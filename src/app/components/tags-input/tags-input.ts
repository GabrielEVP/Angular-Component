import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';
import { IconButtonComponent } from '../icon-button/icon-button';

export type TagsInputSize = 'sm' | 'md' | 'lg';
export type TagsInputVariant = 'default' | 'primary' | 'outline';

@Component({
  selector: 'cashly-tags-input',
  standalone: true,
  imports: [CommonModule, FormsModule, IconButtonComponent],
  templateUrl: './tags-input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagsInputComponent),
      multi: true,
    },
  ],
})
export class TagsInputComponent implements ControlValueAccessor {
  @Input() id?: string;
  @Input() name?: string;
  @Input() placeholder = 'Add tags...';
  @Input() disabled = false;
  @Input() required = false;
  @Input() hasError = false;
  @Input() size: TagsInputSize = 'md';
  @Input() variant: TagsInputVariant = 'default';
  @Input() maxTags?: number;
  @Input() allowDuplicates = false;
  @Input() caseSensitive = true;
  @Input() separator?: string;
  @Input() ariaLabel?: string;
  @Input() ariaDescribedBy?: string;

  @Output() tagsChange = new EventEmitter<string[]>();
  @Output() tagAdded = new EventEmitter<string>();
  @Output() tagRemoved = new EventEmitter<string>();
  @Output() blurEvent = new EventEmitter<void>();
  @Output() focusEvent = new EventEmitter<void>();

  tags: string[] = [];
  inputValue = '';

  private onChange: (value: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string[]): void {
    this.tags = value || [];
  }

  registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(): void {
    if (this.separator && this.inputValue.includes(this.separator)) {
      const parts = this.inputValue.split(this.separator);
      const newTag = parts[0].trim();
      this.inputValue = parts.slice(1).join(this.separator);

      if (newTag) {
        this.addTagValue(newTag);
      }
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addTag();
    } else if (event.key === 'Backspace' && !this.inputValue) {
      event.preventDefault();
      this.removeLastTag();
    }
  }

  addTag(): void {
    const trimmedValue = this.inputValue.trim();
    if (trimmedValue) {
      this.addTagValue(trimmedValue);
      this.inputValue = '';
    }
  }

  private addTagValue(value: string): void {
    if (this.disabled) return;
    if (this.isMaxReached) return;

    const isDuplicate = this.tags.some(tag =>
      this.caseSensitive
        ? tag === value
        : tag.toLowerCase() === value.toLowerCase()
    );

    if (!this.allowDuplicates && isDuplicate) return;

    this.tags = [...this.tags, value];
    this.onChange(this.tags);
    this.tagsChange.emit(this.tags);
    this.tagAdded.emit(value);
  }

  removeTag(index: number): void {
    if (this.disabled) return;

    const removedTag = this.tags[index];
    this.tags = this.tags.filter((_, i) => i !== index);
    this.onChange(this.tags);
    this.tagsChange.emit(this.tags);
    this.tagRemoved.emit(removedTag);
  }

  removeLastTag(): void {
    if (this.tags.length > 0) {
      this.removeTag(this.tags.length - 1);
    }
  }

  onBlur(): void {
    if (this.inputValue.trim()) {
      this.addTag();
    }
    this.onTouched();
    this.blurEvent.emit();
  }

  onFocus(): void {
    this.focusEvent.emit();
  }

  get isMaxReached(): boolean {
    return this.maxTags !== undefined && this.tags.length >= this.maxTags;
  }

  get effectivePlaceholder(): string {
    return this.tags.length === 0 ? this.placeholder : '';
  }

  get containerClasses(): string {
    const baseClasses =
      'flex flex-wrap items-center gap-2 min-h-10 w-full rounded-md border bg-ds-bg-primary px-3 py-2 transition-all duration-200';

    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    const stateClasses = this.hasError
      ? 'border-ds-error focus-within:ring-2 focus-within:ring-ds-error'
      : 'border-ds-border focus-within:ring-2 focus-within:ring-ds-primary';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed bg-ds-bg-secondary'
      : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${disabledClasses}`.trim();
  }

  getTagClasses(tag: string): string {
    const baseClasses =
      'inline-flex items-center gap-1 px-2 py-1 rounded-md transition-all';

    const variantClasses = {
      default: 'bg-ds-bg-secondary text-ds-text-primary hover:bg-ds-hover',
      primary: 'bg-ds-primary text-ds-bg-primary hover:opacity-90',
      outline:
        'border border-ds-border text-ds-text-primary hover:bg-ds-bg-secondary',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get inputClasses(): string {
    return 'flex-1 min-w-[120px] bg-transparent outline-none placeholder:text-ds-text-tertiary disabled:cursor-not-allowed';
  }

  get removeButtonClasses(): string {
    return 'inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors';
  }
}
