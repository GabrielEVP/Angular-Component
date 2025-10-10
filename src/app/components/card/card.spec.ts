import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardComponent } from './card';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should have default padding as md', () => {
    expect(component.padding).toBe('md');
  });

  it('should not be clickable by default', () => {
    expect(component.clickable).toBe(false);
  });

  it('should apply correct classes for default variant', () => {
    component.variant = 'default';
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    expect(card?.className).toContain('bg-white');
    expect(card?.className).toContain('border');
    expect(card?.className).toContain('border-gray-200');
    expect(card?.className).toContain('rounded-lg');
  });

  it('should apply correct classes for bordered variant', () => {
    component.variant = 'bordered';
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    expect(card?.className).toContain('bg-white');
    expect(card?.className).toContain('border-2');
    expect(card?.className).toContain('border-black');
  });

  it('should apply correct classes for elevated variant', () => {
    component.variant = 'elevated';
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    expect(card?.className).toContain('bg-white');
    expect(card?.className).toContain('shadow-lg');
  });

  it('should apply correct classes for minimal variant', () => {
    component.variant = 'minimal';
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    expect(card?.className).toContain('bg-white');
    expect(card?.className).toContain('border-b');
    expect(card?.className).toContain('border-gray-200');
  });

  it('should show title when provided', () => {
    component.title = 'Test Title';
    fixture.detectChanges();
    const title = fixture.nativeElement.querySelector('h3');
    expect(title?.textContent).toContain('Test Title');
  });

  it('should show subtitle when provided', () => {
    component.subtitle = 'Test Subtitle';
    fixture.detectChanges();
    const subtitle = fixture.nativeElement.querySelector('p');
    expect(subtitle?.textContent).toContain('Test Subtitle');
  });

  it('should show content when provided', () => {
    component.content = 'Test Content';
    fixture.detectChanges();
    const content = fixture.nativeElement.querySelector('p');
    expect(content?.textContent).toContain('Test Content');
  });

  it('should show image when imageUrl is provided and variant is not minimal', () => {
    component.imageUrl = 'test.jpg';
    component.imageAlt = 'Test Image';
    component.variant = 'default';
    fixture.detectChanges();
    const image = fixture.nativeElement.querySelector('img');
    expect(image).toBeTruthy();
    expect(image?.src).toContain('test.jpg');
    expect(image?.alt).toBe('Test Image');
  });

  it('should not show image when variant is minimal', () => {
    component.imageUrl = 'test.jpg';
    component.variant = 'minimal';
    fixture.detectChanges();
    const image = fixture.nativeElement.querySelector('img');
    expect(image).toBeFalsy();
  });

  it('should not show header when no title or subtitle provided', () => {
    component.title = '';
    component.subtitle = '';
    fixture.detectChanges();
    const header = fixture.nativeElement.querySelector('div:has(h3)');
    expect(header).toBeFalsy();
  });

  it('should not show content section when no content provided', () => {
    component.content = '';
    fixture.detectChanges();
    const contentDiv = fixture.nativeElement.querySelector('div > p');
    expect(contentDiv).toBeFalsy();
  });

  it('should apply clickable styles when clickable is true', () => {
    component.clickable = true;
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    expect(card?.className).toContain('cursor-pointer');
    expect(card?.className).toContain('hover:shadow-md');
  });

  it('should emit click event when clicked and clickable', () => {
    component.clickable = true;
    let clicked = false;
    component.onClick = () => {
      clicked = true;
    };
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('div');
    card.click();
    expect(clicked).toBe(true);
  });

  it('should have hasImage property return true when imageUrl is provided', () => {
    component.imageUrl = 'test.jpg';
    expect(component.hasImage).toBe(true);
  });

  it('should have hasImage property return false when imageUrl is empty', () => {
    component.imageUrl = '';
    expect(component.hasImage).toBe(false);
  });

  it('should have hasHeader property return true when title is provided', () => {
    component.title = 'Test Title';
    expect(component.hasHeader).toBe(true);
  });

  it('should have hasHeader property return true when subtitle is provided', () => {
    component.subtitle = 'Test Subtitle';
    expect(component.hasHeader).toBe(true);
  });

  it('should have hasHeader property return false when no title or subtitle', () => {
    component.title = '';
    component.subtitle = '';
    expect(component.hasHeader).toBe(false);
  });

  it('should have hasContent property return true when content is provided', () => {
    component.content = 'Test Content';
    expect(component.hasContent).toBe(true);
  });

  it('should have hasContent property return false when content is empty', () => {
    component.content = '';
    expect(component.hasContent).toBe(false);
  });
});
