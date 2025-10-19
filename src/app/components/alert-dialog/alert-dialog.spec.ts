import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertDialogComponent } from './alert-dialog';

describe('AlertDialogComponent', () => {
  let component: AlertDialogComponent;
  let fixture: ComponentFixture<AlertDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not be open by default', () => {
    expect(component.isOpen).toBe(false);
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should have default cancel text', () => {
    expect(component.cancelText).toBe('Cancelar');
  });

  it('should have default confirm text', () => {
    expect(component.confirmText).toBe('Confirmar');
  });

  it('should render dialog when isOpen is true', () => {
    component.isOpen = true;
    fixture.detectChanges();
    const dialog = fixture.nativeElement.querySelector('.fixed');
    expect(dialog).toBeTruthy();
  });

  it('should not render dialog when isOpen is false', () => {
    component.isOpen = false;
    fixture.detectChanges();
    const dialog = fixture.nativeElement.querySelector('.fixed');
    expect(dialog).toBeFalsy();
  });

  it('should render title when provided', () => {
    component.isOpen = true;
    component.title = 'Test Title';
    fixture.detectChanges();
    const title = fixture.nativeElement.querySelector('h2');
    expect(title?.textContent).toContain('Test Title');
  });

  it('should render description when provided', () => {
    component.isOpen = true;
    component.description = 'Test description';
    fixture.detectChanges();
    const description = fixture.nativeElement.querySelector('p');
    expect(description?.textContent).toContain('Test description');
  });

  it('should emit onCancel when cancel is called', () => {
    jest.spyOn(component.onCancel, 'emit');
    component.cancel();
    expect(component.onCancel.emit).toHaveBeenCalled();
  });

  it('should emit onConfirm when confirm is called', () => {
    jest.spyOn(component.onConfirm, 'emit');
    component.confirm();
    expect(component.onConfirm.emit).toHaveBeenCalled();
  });

  it('should close dialog when cancel is called', () => {
    component.isOpen = true;
    component.cancel();
    expect(component.isOpen).toBe(false);
  });

  it('should emit isOpenChange when cancel is called', () => {
    jest.spyOn(component.isOpenChange, 'emit');
    component.cancel();
    expect(component.isOpenChange.emit).toHaveBeenCalledWith(false);
  });

  it('should apply default variant classes', () => {
    component.variant = 'default';
    expect(component.confirmButtonClasses).toContain('bg-ds-text-primary');
    expect(component.confirmButtonClasses).toContain('text-ds-bg-primary');
  });

  it('should apply destructive variant classes', () => {
    component.variant = 'destructive';
    expect(component.confirmButtonClasses).toContain('bg-ds-error');
    expect(component.confirmButtonClasses).toContain('text-ds-bg-primary');
  });

  it('should render cancel button with custom text', () => {
    component.isOpen = true;
    component.cancelText = 'No';
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('button');
    expect(buttons[0]?.textContent?.trim()).toBe('No');
  });

  it('should render confirm button with custom text', () => {
    component.isOpen = true;
    component.confirmText = 'Yes';
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('button');
    expect(buttons[1]?.textContent?.trim()).toBe('Yes');
  });
});
