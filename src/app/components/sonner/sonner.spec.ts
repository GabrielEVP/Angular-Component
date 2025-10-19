import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { SonnerComponent } from './sonner';
import { SonnerService } from './sonner.service';

describe('SonnerComponent', () => {
  let component: SonnerComponent;
  let fixture: ComponentFixture<SonnerComponent>;
  let service: SonnerService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SonnerComponent],
      providers: [SonnerService],
    }).compileComponents();

    fixture = TestBed.createComponent(SonnerComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(SonnerService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default position as top-right', () => {
    expect(component.position).toBe('top-right');
  });

  it('should render toasts container with correct position classes', () => {
    component.position = 'top-left';
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('aside');
    expect(container).toBeTruthy();
    expect(container.className).toContain('top-0');
    expect(container.className).toContain('left-0');
  });

  it('should render toasts container with bottom-right position', () => {
    component.position = 'bottom-right';
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('aside');
    expect(container.className).toContain('bottom-0');
    expect(container.className).toContain('right-0');
  });

  it('should render toasts container with bottom-left position', () => {
    component.position = 'bottom-left';
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('aside');
    expect(container.className).toContain('bottom-0');
    expect(container.className).toContain('left-0');
  });

  it('should have correct ARIA attributes for accessibility', () => {
    const container = fixture.nativeElement.querySelector('aside');
    expect(container.getAttribute('role')).toBe('region');
    expect(container.getAttribute('aria-label')).toBe('Notifications');
  });

  it('should display toast when service adds one', fakeAsync(() => {
    service.success('Success message');
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    expect(toasts.length).toBe(1);
  }));

  it('should display success toast with correct styling', fakeAsync(() => {
    service.success('Success message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.className).toContain('bg-ds-success');
  }));

  it('should display error toast with correct styling', fakeAsync(() => {
    service.error('Error message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.className).toContain('bg-ds-error');
  }));

  it('should display warning toast with correct styling', fakeAsync(() => {
    service.warning('Warning message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.className).toContain('bg-ds-warning');
  }));

  it('should display info toast with correct styling', fakeAsync(() => {
    service.info('Info message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.className).toContain('bg-ds-info');
  }));

  it('should display toast message correctly', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    const message = fixture.nativeElement.querySelector('p');
    expect(message.textContent).toContain('Test message');
  }));

  it('should display multiple toasts in stack', fakeAsync(() => {
    service.success('First toast');
    service.error('Second toast');
    service.warning('Third toast');
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    expect(toasts.length).toBe(3);
  }));

  it('should render close button', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('button');
    expect(closeButton).toBeTruthy();
    expect(closeButton.getAttribute('aria-label')).toBe('Close notification');
  }));

  it('should remove toast when close button is clicked', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('button');
    closeButton.click();
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    expect(toasts.length).toBe(0);
  }));

  it('should auto-dismiss toast after default duration', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(1);

    tick(4000);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(0);
  }));

  it('should auto-dismiss toast after custom duration', fakeAsync(() => {
    service.success('Test message', 2000);
    tick();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(1);

    tick(2000);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(0);
  }));

  it('should not auto-dismiss if duration is 0', fakeAsync(() => {
    service.success('Test message', 0);
    tick();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(1);

    tick(10000);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(1);
  }));

  it('should have proper ARIA live region for toasts', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.getAttribute('role')).toBe('status');
    expect(toast.getAttribute('aria-live')).toBe('polite');
    expect(toast.getAttribute('aria-atomic')).toBe('true');
  }));

  it('should apply entrance animation', fakeAsync(() => {
    service.success('Test message');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast.className).toContain('animate-');
  }));

  it('should maintain toast order (newest on top)', fakeAsync(() => {
    service.success('First');
    tick(100);
    service.error('Second');
    tick(100);
    service.info('Third');
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    const messages = Array.from(toasts).map((t: any) =>
      t.querySelector('p').textContent.trim()
    );
    expect(messages[0]).toBe('Third');
    expect(messages[1]).toBe('Second');
    expect(messages[2]).toBe('First');
  }));

  it('should clear all toasts when clearAll is called', fakeAsync(() => {
    service.success('First');
    service.error('Second');
    service.warning('Third');
    tick();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(3);

    service.clearAll();
    tick();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length).toBe(0);
  }));

  it('should handle rapid toast additions', fakeAsync(() => {
    for (let i = 0; i < 10; i++) {
      service.success(`Toast ${i}`);
    }
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    expect(toasts.length).toBe(10);
  }));

  it('should use semantic article element for toast', fakeAsync(() => {
    service.success('Test');
    tick();
    fixture.detectChanges();

    const toast = fixture.nativeElement.querySelector('article');
    expect(toast).toBeTruthy();
  }));

  it('should use semantic aside element for container', () => {
    const container = fixture.nativeElement.querySelector('aside');
    expect(container).toBeTruthy();
  });

  it('should render icon for success toast', fakeAsync(() => {
    service.success('Success');
    tick();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('svg');
    expect(icon).toBeTruthy();
  }));

  it('should render icon for error toast', fakeAsync(() => {
    service.error('Error');
    tick();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('svg');
    expect(icon).toBeTruthy();
  }));

  it('should render icon for warning toast', fakeAsync(() => {
    service.warning('Warning');
    tick();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('svg');
    expect(icon).toBeTruthy();
  }));

  it('should render icon for info toast', fakeAsync(() => {
    service.info('Info');
    tick();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('svg');
    expect(icon).toBeTruthy();
  }));

  it('should handle empty message gracefully', fakeAsync(() => {
    service.success('');
    tick();
    fixture.detectChanges();

    const toasts = fixture.nativeElement.querySelectorAll('article');
    expect(toasts.length).toBe(1);
  }));

  it('should handle long messages', fakeAsync(() => {
    const longMessage =
      'This is a very long message that should be displayed properly in the toast notification without breaking the layout or causing any visual issues';
    service.success(longMessage);
    tick();
    fixture.detectChanges();

    const message = fixture.nativeElement.querySelector('p');
    expect(message.textContent).toContain(longMessage);
  }));

  it('should position toasts correctly with gap between them', fakeAsync(() => {
    service.success('First');
    service.error('Second');
    tick();
    fixture.detectChanges();

    const container = fixture.nativeElement.querySelector('aside');
    expect(container.className).toContain('gap-');
  }));
});
