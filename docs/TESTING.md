# 🧪 Testing Guide

## Testing Strategy

Cashly Components uses Jest with Angular Testing Library for comprehensive test coverage.

### Test Distribution

- **Unit Tests**: 80% - Individual component logic
- **Integration Tests**: 15% - Component interactions
- **E2E Tests**: 5% - User workflows (Storybook + manual)

## Test Setup

### Configuration Files

**`jest.config.json`**

```json
{
  "preset": "jest-preset-angular",
  "setupFilesAfterEnv": ["<rootDir>/src/setup-jest.ts"],
  "testEnvironment": "jsdom",
  "testMatch": ["**/*.spec.ts"],
  "collectCoverageFrom": [
    "src/app/**/*.ts",
    "!src/app/**/*.stories.ts",
    "!src/app/**/*.d.ts"
  ],
  "coverageThreshold": {
    "global": {
      "branches": 70,
      "functions": 70,
      "lines": 70,
      "statements": 70
    }
  }
}
```

**`src/setup-jest.ts`**

```typescript
import 'jest-preset-angular/setup-jest';

Object.defineProperty(window, 'CSS', { value: null });
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    display: 'none',
    appearance: ['-webkit-appearance'],
  }),
});

Object.defineProperty(document, 'doctype', {
  value: '<!DOCTYPE html>',
});

Object.defineProperty(document.body.style, 'transform', {
  value: () => ({
    enumerable: true,
    configurable: true,
  }),
});
```

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Watch mode (runs on file changes)
npm run test:watch

# Coverage report
npm run test:coverage

# Run specific test file
npm test -- button.spec.ts

# Run tests matching pattern
npm test -- --testNamePattern="should render"

# Update snapshots
npm test -- -u

# Docker test environment
npm run test:docker
```

## Writing Tests

### Test Structure (AAA Pattern)

```typescript
describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    // Arrange - setup done in beforeEach

    // Act
    fixture.detectChanges();

    // Assert
    expect(component).toBeTruthy();
  });
});
```

### Testing Component Properties

```typescript
it('should display the correct label', () => {
  // Arrange
  component.label = 'Click Me';

  // Act
  fixture.detectChanges();

  // Assert
  const button = fixture.nativeElement.querySelector('button');
  expect(button.textContent).toContain('Click Me');
});

it('should apply disabled state', () => {
  // Arrange
  component.disabled = true;

  // Act
  fixture.detectChanges();

  // Assert
  const button = fixture.nativeElement.querySelector('button');
  expect(button.disabled).toBe(true);
});
```

### Testing Events

```typescript
it('should emit clicked event when button is clicked', () => {
  // Arrange
  spyOn(component.clicked, 'emit');

  // Act
  const button = fixture.nativeElement.querySelector('button');
  button.click();

  // Assert
  expect(component.clicked.emit).toHaveBeenCalled();
});

it('should emit value on input change', () => {
  // Arrange
  let emittedValue: string | undefined;
  component.valueChange.subscribe((value: string) => {
    emittedValue = value;
  });

  // Act
  const input = fixture.nativeElement.querySelector('input');
  input.value = 'test value';
  input.dispatchEvent(new Event('input'));

  // Assert
  expect(emittedValue).toBe('test value');
});
```

### Testing with Inputs

```typescript
it('should update when input changes', () => {
  // Arrange
  component.variant = 'primary';
  fixture.detectChanges();

  // Act
  component.variant = 'secondary';
  fixture.detectChanges();

  // Assert
  const element = fixture.nativeElement.querySelector('.card');
  expect(element.classList.contains('bg-gray-500')).toBe(true);
});
```

### Testing Conditional Rendering

```typescript
it('should show error message when hasError is true', () => {
  // Arrange
  component.hasError = false;
  fixture.detectChanges();

  // Assert - should not be visible
  let errorElement = fixture.nativeElement.querySelector('.error');
  expect(errorElement).toBeNull();

  // Act
  component.hasError = true;
  fixture.detectChanges();

  // Assert - should be visible
  errorElement = fixture.nativeElement.querySelector('.error');
  expect(errorElement).toBeTruthy();
  expect(errorElement.textContent).toContain('Error occurred');
});
```

### Testing Lists and Loops

```typescript
it('should render all items in the list', () => {
  // Arrange
  component.items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ];

  // Act
  fixture.detectChanges();

  // Assert
  const listItems = fixture.nativeElement.querySelectorAll('.list-item');
  expect(listItems.length).toBe(3);
  expect(listItems[0].textContent).toContain('Item 1');
  expect(listItems[1].textContent).toContain('Item 2');
  expect(listItems[2].textContent).toContain('Item 3');
});
```

### Testing with Services

```typescript
describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', ['getUsers']);

    await TestBed.configureTestingModule({
      imports: [UserListComponent],
      providers: [{ provide: UserService, useValue: userServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
  });

  it('should load users on init', () => {
    // Arrange
    const mockUsers = [
      { id: 1, name: 'User 1' },
      { id: 2, name: 'User 2' },
    ];
    userService.getUsers.and.returnValue(of(mockUsers));

    // Act
    component.ngOnInit();
    fixture.detectChanges();

    // Assert
    expect(userService.getUsers).toHaveBeenCalled();
    expect(component.users).toEqual(mockUsers);
  });
});
```

### Testing Async Operations

```typescript
it('should handle async data loading', fakeAsync(() => {
  // Arrange
  const mockData = { id: 1, value: 'test' };
  component.loadData(); // Returns a promise or observable

  // Act
  tick(1000); // Simulate passage of time
  fixture.detectChanges();

  // Assert
  expect(component.data).toEqual(mockData);
}));

it('should debounce search input', fakeAsync(() => {
  // Arrange
  spyOn(component, 'performSearch');

  // Act
  component.searchTerm.next('test');
  tick(299); // Less than debounce time
  expect(component.performSearch).not.toHaveBeenCalled();

  tick(1); // Complete debounce time (300ms)

  // Assert
  expect(component.performSearch).toHaveBeenCalledWith('test');
}));
```

### Testing Forms

```typescript
import { ReactiveFormsModule } from '@angular/forms';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormComponent, ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create form with email and password controls', () => {
    expect(component.loginForm.contains('email')).toBe(true);
    expect(component.loginForm.contains('password')).toBe(true);
  });

  it('should mark email as invalid when empty', () => {
    const emailControl = component.loginForm.get('email');
    emailControl?.setValue('');
    expect(emailControl?.valid).toBe(false);
  });

  it('should validate email format', () => {
    const emailControl = component.loginForm.get('email');

    emailControl?.setValue('invalid-email');
    expect(emailControl?.valid).toBe(false);

    emailControl?.setValue('valid@email.com');
    expect(emailControl?.valid).toBe(true);
  });

  it('should disable submit button when form is invalid', () => {
    component.loginForm.setValue({
      email: '',
      password: '',
    });
    fixture.detectChanges();

    const submitButton = fixture.nativeElement.querySelector(
      'button[type="submit"]'
    );
    expect(submitButton.disabled).toBe(true);
  });
});
```

### Testing Component Interactions

```typescript
describe('ParentChildInteraction', () => {
  it('should pass data from parent to child', () => {
    // Arrange
    @Component({
      template: '<app-child [data]="parentData"></app-child>',
      standalone: true,
      imports: [ChildComponent],
    })
    class TestHostComponent {
      parentData = { value: 'test' };
    }

    const fixture = TestBed.createComponent(TestHostComponent);
    const childComponent = fixture.debugElement.query(
      By.directive(ChildComponent)
    ).componentInstance;

    // Act
    fixture.detectChanges();

    // Assert
    expect(childComponent.data).toEqual({ value: 'test' });
  });
});
```

### Snapshot Testing

```typescript
it('should match snapshot', () => {
  component.title = 'Test Title';
  component.variant = 'primary';
  fixture.detectChanges();

  expect(fixture.nativeElement).toMatchSnapshot();
});
```

## Testing Best Practices

### 1. Test Naming Convention

```typescript
// Good
it('should display error message when form is invalid', () => {});
it('should emit clicked event when button is clicked', () => {});

// Bad
it('test button', () => {});
it('works', () => {});
```

### 2. One Assertion Per Test (when possible)

```typescript
// Good
it('should set disabled state to true', () => {
  component.disabled = true;
  expect(component.disabled).toBe(true);
});

it('should apply disabled class when disabled', () => {
  component.disabled = true;
  fixture.detectChanges();
  const element = fixture.nativeElement.querySelector('button');
  expect(element.classList.contains('disabled')).toBe(true);
});

// Acceptable (related assertions)
it('should initialize form with empty values', () => {
  expect(component.form.get('email')?.value).toBe('');
  expect(component.form.get('password')?.value).toBe('');
});
```

### 3. Use Test Data Builders

```typescript
class UserBuilder {
  private user: User = {
    id: 1,
    name: 'Test User',
    email: 'test@example.com',
  };

  withId(id: number): this {
    this.user.id = id;
    return this;
  }

  withName(name: string): this {
    this.user.name = name;
    return this;
  }

  build(): User {
    return this.user;
  }
}

// Usage
it('should display user name', () => {
  const user = new UserBuilder().withName('John Doe').build();
  component.user = user;
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('John Doe');
});
```

### 4. Clean Up After Tests

```typescript
afterEach(() => {
  fixture.destroy();
});
```

## Coverage Reports

### View Coverage

```bash
npm run test:coverage
```

Coverage report is generated in `coverage/` directory.

Open `coverage/index.html` in browser to view detailed report.

### Coverage Thresholds

Minimum coverage requirements:

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

## Debugging Tests

### Debug in VS Code

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Jest Debug",
      "program": "${workspaceFolder}/node_modules/.bin/jest",
      "args": ["--runInBand", "--no-cache"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

### Debug Specific Test

```bash
npm test -- --testNamePattern="should display title" --watch
```

## Continuous Integration

Tests run automatically on:

- Git push
- Pull requests
- Docker test environment

```bash
docker compose --profile test up --build
```

## Next Steps

- Read [Component Development Guide](COMPONENTS.md)
- Check [Storybook Guide](STORYBOOK.md)
- Review test examples in `src/app/components/`
