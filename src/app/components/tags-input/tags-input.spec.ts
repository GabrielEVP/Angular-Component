import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { TagsInputComponent } from './tags-input';

describe('TagsInputComponent', () => {
  let component: TagsInputComponent;
  let fixture: ComponentFixture<TagsInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagsInputComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TagsInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render input element', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input).toBeTruthy();
    });

    it('should render tags container', () => {
      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container).toBeTruthy();
    });

    it('should render tag items', () => {
      component.tags = ['Angular', 'TypeScript'];
      fixture.detectChanges();

      const tags = fixture.nativeElement.querySelectorAll('[role="listitem"]');
      expect(tags.length).toBe(2);
    });
  });

  describe('Tag Management', () => {
    it('should add tag on Enter', () => {
      component.inputValue = 'React';
      component.onKeyDown(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();

      expect(component.tags).toContain('React');
    });

    it('should add tag on separator character', () => {
      component.separator = ',';
      component.inputValue = 'Vue,';
      component.onInput();
      fixture.detectChanges();

      expect(component.tags).toContain('Vue');
    });

    it('should trim whitespace from tags', () => {
      component.inputValue = '  Svelte  ';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toContain('Svelte');
    });

    it('should not add empty tags', () => {
      component.inputValue = '   ';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toHaveLength(0);
    });

    it('should not add duplicate tags', () => {
      component.tags = ['Angular'];
      component.inputValue = 'Angular';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags.filter(t => t === 'Angular')).toHaveLength(1);
    });

    it('should allow duplicate tags when enabled', () => {
      component.allowDuplicates = true;
      component.tags = ['Angular'];
      component.inputValue = 'Angular';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags.filter(t => t === 'Angular')).toHaveLength(2);
    });
  });

  describe('Tag Removal', () => {
    beforeEach(() => {
      component.tags = ['Angular', 'React', 'Vue'];
      fixture.detectChanges();
    });

    it('should remove tag on button click', () => {
      component.removeTag(1);
      fixture.detectChanges();

      expect(component.tags).toEqual(['Angular', 'Vue']);
    });

    it('should remove last tag on Backspace', () => {
      component.inputValue = '';
      component.onKeyDown(new KeyboardEvent('keydown', { key: 'Backspace' }));
      fixture.detectChanges();

      expect(component.tags).toEqual(['Angular', 'React']);
    });

    it('should not remove tag on Backspace with input', () => {
      component.inputValue = 'test';
      component.onKeyDown(new KeyboardEvent('keydown', { key: 'Backspace' }));
      fixture.detectChanges();

      expect(component.tags).toHaveLength(3);
    });

    it('should emit tagsChange on removal', () => {
      const spy = jest.spyOn(component.tagsChange, 'emit');
      component.removeTag(0);

      expect(spy).toHaveBeenCalledWith(['React', 'Vue']);
    });
  });

  describe('Max Tags', () => {
    it('should not add tag when max reached', () => {
      component.maxTags = 2;
      component.tags = ['Tag1', 'Tag2'];
      component.inputValue = 'Tag3';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toEqual(['Tag1', 'Tag2']);
    });

    it('should disable input when max reached', () => {
      component.maxTags = 2;
      component.tags = ['Tag1', 'Tag2'];
      fixture.detectChanges();

      expect(component.isMaxReached).toBe(true);
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container.className).toContain('text-xs');
    });

    it('should apply medium size by default', () => {
      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container.className).toContain('text-sm');
    });

    it('should apply large size', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container.className).toContain('text-base');
    });
  });

  describe('Disabled State', () => {
    it('should apply disabled attribute', async () => {
      component.disabled = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.disabled).toBe(true);
    });

    it('should disable remove buttons', () => {
      component.tags = ['Tag1'];
      component.disabled = true;
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      buttons.forEach((btn: HTMLButtonElement) => {
        expect(btn.disabled).toBe(true);
      });
    });

    it('should not add tags when disabled', () => {
      component.disabled = true;
      component.inputValue = 'Test';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toHaveLength(0);
    });
  });

  describe('Error State', () => {
    it('should apply error styles', () => {
      component.hasError = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container.className).toContain('border-ds-error');
    });

    it('should not apply error styles by default', () => {
      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container.className).not.toContain('border-ds-error');
    });
  });

  describe('Placeholder', () => {
    it('should show placeholder when empty', () => {
      component.placeholder = 'Add tags';
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.placeholder).toBe('Add tags');
    });

    it('should hide placeholder with tags', () => {
      component.tags = ['Tag1'];
      component.placeholder = 'Add tags';
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.placeholder).toBe('');
    });
  });

  describe('Accessibility', () => {
    it('should have role list', () => {
      const container = fixture.nativeElement.querySelector('[role="list"]');
      expect(container).toBeTruthy();
    });

    it('should have listitem role on tags', () => {
      component.tags = ['Tag1'];
      fixture.detectChanges();

      const tag = fixture.nativeElement.querySelector('[role="listitem"]');
      expect(tag).toBeTruthy();
    });

    it('should apply aria-label to remove buttons', () => {
      component.tags = ['Angular'];
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-label')).toContain('Remove');
    });

    it('should apply aria-invalid when hasError', () => {
      component.hasError = true;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-invalid')).toBe('true');
    });
  });

  describe('Events', () => {
    it('should emit blur event', () => {
      const spy = jest.spyOn(component.blurEvent, 'emit');
      const input = fixture.nativeElement.querySelector('input');

      input.dispatchEvent(new Event('blur'));
      expect(spy).toHaveBeenCalled();
    });

    it('should emit focus event', () => {
      const spy = jest.spyOn(component.focusEvent, 'emit');
      const input = fixture.nativeElement.querySelector('input');

      input.dispatchEvent(new Event('focus'));
      expect(spy).toHaveBeenCalled();
    });

    it('should emit tagAdded event', () => {
      const spy = jest.spyOn(component.tagAdded, 'emit');
      component.inputValue = 'NewTag';
      component.addTag();

      expect(spy).toHaveBeenCalledWith('NewTag');
    });

    it('should emit tagRemoved event', () => {
      const spy = jest.spyOn(component.tagRemoved, 'emit');
      component.tags = ['Tag1'];
      component.removeTag(0);

      expect(spy).toHaveBeenCalledWith('Tag1');
    });
  });

  describe('Tag Variants', () => {
    it('should apply default variant', () => {
      component.tags = ['Tag'];
      fixture.detectChanges();

      const tag = fixture.nativeElement.querySelector('[role="listitem"]');
      expect(tag.className).toContain('bg-ds-bg-secondary');
    });

    it('should apply primary variant', () => {
      component.tags = ['Tag'];
      component.variant = 'primary';
      fixture.detectChanges();

      const tag = fixture.nativeElement.querySelector('[role="listitem"]');
      expect(tag.className).toContain('bg-ds-primary');
    });

    it('should apply outline variant', () => {
      component.tags = ['Tag'];
      component.variant = 'outline';
      fixture.detectChanges();

      const tag = fixture.nativeElement.querySelector('[role="listitem"]');
      expect(tag.className).toContain('border-ds-border');
    });
  });

  describe('Case Sensitivity', () => {
    it('should be case sensitive by default', () => {
      component.tags = ['Angular'];
      component.inputValue = 'angular';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toContain('angular');
      expect(component.tags).toHaveLength(2);
    });

    it('should be case insensitive when configured', () => {
      component.caseSensitive = false;
      component.tags = ['Angular'];
      component.inputValue = 'angular';
      component.addTag();
      fixture.detectChanges();

      expect(component.tags).toHaveLength(1);
    });
  });
});
