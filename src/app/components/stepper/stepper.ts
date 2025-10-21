import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Step {
  title: string;
  description?: string;
  state?: 'pending' | 'active' | 'completed' | 'error';
  icon?: string;
}

@Component({
  selector: 'cashly-stepper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stepper.html',
})
export class StepperComponent {
  @Input() steps: Step[] = [];
  @Input() currentStep: number = 0;
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() clickableSteps: boolean = true;

  @Output() stepChange = new EventEmitter<number>();

  getStepState(index: number): 'pending' | 'active' | 'completed' | 'error' {
    const step = this.steps[index];

    if (step.state) {
      return step.state;
    }

    if (index < this.currentStep) {
      return 'completed';
    } else if (index === this.currentStep) {
      return 'active';
    } else {
      return 'pending';
    }
  }

  next(): void {
    if (this.canGoNext()) {
      this.currentStep++;
      this.stepChange.emit(this.currentStep);
    }
  }

  previous(): void {
    if (this.canGoPrevious()) {
      this.currentStep--;
      this.stepChange.emit(this.currentStep);
    }
  }

  goToStep(index: number): void {
    if (this.isStepClickable(index)) {
      this.currentStep = index;
      this.stepChange.emit(this.currentStep);
    }
  }

  canGoNext(): boolean {
    return this.currentStep < this.steps.length - 1;
  }

  canGoPrevious(): boolean {
    return this.currentStep > 0;
  }

  isStepClickable(index: number): boolean {
    if (!this.clickableSteps) {
      return false;
    }

    const step = this.steps[index];
    if (step?.state === 'error') {
      return false;
    }

    return true;
  }

  getStepClasses(index: number): string {
    const state = this.getStepState(index);
    const isClickable = this.isStepClickable(index);

    const baseClasses = 'flex items-center gap-3 transition-all duration-200';
    const clickableClasses = isClickable
      ? 'cursor-pointer hover:opacity-80'
      : 'cursor-default';

    return `${baseClasses} ${clickableClasses}`;
  }

  getStepIndicatorClasses(index: number): string {
    const state = this.getStepState(index);

    const baseClasses =
      'flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium transition-all duration-200 shrink-0';

    const stateClasses = {
      pending:
        'bg-ds-bg-tertiary text-ds-text-tertiary border-2 border-ds-border',
      active:
        'bg-ds-accent text-ds-primary-text border-2 border-ds-accent ring-4 ring-ds-accent/20',
      completed:
        'bg-ds-success text-ds-primary-text border-2 border-ds-success',
      error: 'bg-ds-error text-ds-primary-text border-2 border-ds-error',
    };

    return `${baseClasses} ${stateClasses[state]}`;
  }

  getConnectorClasses(index: number): string {
    const state = this.getStepState(index);
    const nextState =
      index < this.steps.length - 1 ? this.getStepState(index + 1) : 'pending';

    const baseClasses =
      this.orientation === 'horizontal'
        ? 'h-0.5 flex-1 mx-2'
        : 'w-0.5 h-12 ml-5';

    const colorClasses =
      state === 'completed' || state === 'active'
        ? 'bg-ds-success'
        : 'bg-ds-border';

    return `${baseClasses} ${colorClasses} transition-colors duration-200`;
  }

  getContainerClasses(): string {
    const baseClasses = 'flex';
    const orientationClasses =
      this.orientation === 'horizontal' ? 'flex-row items-center' : 'flex-col';

    return `${baseClasses} ${orientationClasses}`;
  }

  getStepContentClasses(): string {
    return this.orientation === 'horizontal'
      ? 'flex flex-col items-start'
      : 'flex flex-col';
  }

  getStepTitleClasses(index: number): string {
    const state = this.getStepState(index);

    const baseClasses = 'text-sm font-medium transition-colors duration-200';
    const colorClasses =
      state === 'active'
        ? 'text-ds-text-primary'
        : state === 'completed'
          ? 'text-ds-text-primary'
          : state === 'error'
            ? 'text-ds-error'
            : 'text-ds-text-tertiary';

    return `${baseClasses} ${colorClasses}`;
  }

  getStepDescriptionClasses(index: number): string {
    const state = this.getStepState(index);

    const baseClasses = 'text-xs transition-colors duration-200 mt-0.5';
    const colorClasses =
      state === 'active' || state === 'completed'
        ? 'text-ds-text-secondary'
        : 'text-ds-text-tertiary';

    return `${baseClasses} ${colorClasses}`;
  }

  shouldShowConnector(index: number): boolean {
    return index < this.steps.length - 1;
  }

  getStepWrapperClasses(): string {
    return this.orientation === 'horizontal'
      ? 'flex items-center flex-1'
      : 'flex items-start gap-3';
  }
}
