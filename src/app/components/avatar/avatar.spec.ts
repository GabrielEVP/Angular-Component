import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvatarComponent } from './avatar';

describe('AvatarComponent', () => {
  let component: AvatarComponent;
  let fixture: ComponentFixture<AvatarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AvatarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default alt text', () => {
    expect(component.alt).toBe('Avatar');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should have default shape as circle', () => {
    expect(component.shape).toBe('circle');
  });

  it('should have default status as none', () => {
    expect(component.status).toBe('none');
  });

  it('should have empty src by default', () => {
    expect(component.src).toBe('');
  });

  it('should have empty fallback by default', () => {
    expect(component.fallback).toBe('');
  });

  it('should not have imageError by default', () => {
    expect(component.imageError).toBe(false);
  });

  it('should apply correct classes for small size', () => {
    component.size = 'sm';
    expect(component.avatarClasses).toContain('w-8');
    expect(component.avatarClasses).toContain('h-8');
    expect(component.avatarClasses).toContain('text-xs');
  });

  it('should apply correct classes for medium size', () => {
    component.size = 'md';
    expect(component.avatarClasses).toContain('w-10');
    expect(component.avatarClasses).toContain('h-10');
    expect(component.avatarClasses).toContain('text-sm');
  });

  it('should apply correct classes for large size', () => {
    component.size = 'lg';
    expect(component.avatarClasses).toContain('w-12');
    expect(component.avatarClasses).toContain('h-12');
    expect(component.avatarClasses).toContain('text-base');
  });

  it('should apply correct classes for extra large size', () => {
    component.size = 'xl';
    expect(component.avatarClasses).toContain('w-16');
    expect(component.avatarClasses).toContain('h-16');
    expect(component.avatarClasses).toContain('text-lg');
  });

  it('should apply correct classes for circle shape', () => {
    component.shape = 'circle';
    expect(component.avatarClasses).toContain('rounded-full');
  });

  it('should apply correct classes for square shape', () => {
    component.shape = 'square';
    expect(component.avatarClasses).toContain('rounded-md');
  });

  it('should apply correct status classes for online', () => {
    component.status = 'online';
    expect(component.statusClasses).toContain('bg-ds-success');
  });

  it('should apply correct status classes for offline', () => {
    component.status = 'offline';
    expect(component.statusClasses).toContain('bg-ds-text-tertiary');
  });

  it('should apply correct status classes for away', () => {
    component.status = 'away';
    expect(component.statusClasses).toContain('bg-ds-warning');
  });

  it('should generate initials from fallback text', () => {
    component.fallback = 'John Doe';
    expect(component.initials).toBe('JD');
  });

  it('should generate initials from alt text when fallback is empty', () => {
    component.alt = 'Jane Smith';
    component.fallback = '';
    expect(component.initials).toBe('JS');
  });

  it('should limit initials to 2 characters', () => {
    component.fallback = 'John Peter Doe';
    expect(component.initials).toBe('JP');
  });

  it('should uppercase initials', () => {
    component.fallback = 'john doe';
    expect(component.initials).toBe('JD');
  });

  it('should set imageError to true when onImageError is called', () => {
    expect(component.imageError).toBe(false);
    component.onImageError();
    expect(component.imageError).toBe(true);
  });

  it('should display image when src is provided and no error', () => {
    component.src = 'https://example.com/avatar.jpg';
    component.imageError = false;
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img');
    expect(img).toBeTruthy();
    expect(img?.src).toContain('avatar.jpg');
  });

  it('should display status indicator when status is not none', () => {
    component.status = 'online';
    fixture.detectChanges();
    const statusIndicator =
      fixture.nativeElement.querySelector('.bg-green-500');
    expect(statusIndicator).toBeTruthy();
  });

  it('should update status indicator size based on avatar size', () => {
    component.size = 'sm';
    component.status = 'online';
    expect(component.statusClasses).toContain('w-2');
    expect(component.statusClasses).toContain('h-2');
  });
});
