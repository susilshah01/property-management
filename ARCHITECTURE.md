# Project Architecture & Organization

## Current Structure Analysis

The project follows a feature-based architecture with shared utilities:

```
src/
├── app/                    # App-level configuration
├── features/               # Feature modules (approvals, listings, etc.)
├── shared/                 # Shared utilities and components
│   ├── api/               # API clients and services
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   └── ui/                # Base UI components
└── styles/                # Global styles
```

## Proposed Enhanced Structure

### 1. Service Layer Organization
```
src/shared/
├── api/
│   ├── base/              # Base classes and utilities
│   │   ├── BaseService.ts
│   │   ├── BaseRepository.ts
│   │   └── ApiUtils.ts
│   ├── types/             # Global type definitions
│   │   ├── common.ts
│   │   ├── api.ts
│   │   └── entities.ts
│   ├── services/          # Specific service implementations
│   │   ├── PropertyApprovalsService.ts
│   │   ├── ListingsService.ts
│   │   └── ProjectsService.ts
│   └── client.ts          # HTTP client configuration
```

### 2. Generic Hooks Organization
```
src/shared/hooks/
├── api/                   # API-related hooks
│   ├── useCrud.ts        # Generic CRUD operations
│   ├── useList.ts        # List management with pagination
│   ├── useEntity.ts      # Single entity management
│   └── useApiState.ts    # API state management
├── ui/                   # UI-related hooks
│   ├── useTable.ts       # Table state management
│   ├── useFilters.ts     # Filter state management
│   └── usePagination.ts  # Pagination logic
└── utils/                # Utility hooks
    ├── useDebounce.ts
    └── useLocalStorage.ts
```

### 3. Reusable UI Components
```
src/shared/components/
├── crud/                 # CRUD-specific components
│   ├── DataTable/
│   ├── EntityForm/
│   ├── EntityDetail/
│   ├── FilterPanel/
│   └── ActionButtons/
├── layout/               # Layout components
│   ├── PageHeader/
│   ├── ContentWrapper/
│   └── Sidebar/
├── feedback/             # User feedback components
│   ├── LoadingState/
│   ├── ErrorBoundary/
│   └── EmptyState/
└── forms/                # Form components
    ├── FormField/
    ├── SearchInput/
    └── DateRangePicker/
```

### 4. Feature Module Structure
```
src/features/[feature]/
├── components/           # Feature-specific components
├── hooks/               # Feature-specific hooks
├── types/               # Feature-specific types
├── utils/               # Feature-specific utilities
└── index.ts             # Feature exports
```

## Design Principles

1. **Separation of Concerns**: Clear separation between UI, business logic, and data access
2. **Reusability**: Generic components and hooks that work across features
3. **Type Safety**: Comprehensive TypeScript coverage
4. **Consistency**: Standardized patterns for common operations
5. **Maintainability**: Easy to extend and modify
6. **Performance**: Optimized for minimal re-renders and efficient data fetching

## Benefits

- **Reduced Code Duplication**: Reusable patterns across modules
- **Consistent UX**: Standardized components and behaviors
- **Faster Development**: Pre-built components for common operations
- **Better Testing**: Isolated, testable units
- **Easier Maintenance**: Clear structure and responsibilities
