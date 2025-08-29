# Architecture Implementation Guide

## Overview

This guide demonstrates how to implement the new generic CRUD architecture across different modules in the property management system. The architecture provides reusable patterns that reduce code duplication and ensure consistency.

## Implementation Steps

### 1. Service Layer Implementation

For each new module, create a service that extends `BaseService`:

```typescript
// src/shared/api/services/YourService.ts
import { BaseService } from '../base/BaseService';
import { BaseEntity, CreateRequest, UpdateRequest, BaseFilters } from '../base/types';

export interface YourEntity extends BaseEntity {
  // Define your entity properties
  name: string;
  status: 'active' | 'inactive';
}

export interface CreateYourEntityRequest extends CreateRequest<YourEntity> {}
export interface UpdateYourEntityRequest extends UpdateRequest<YourEntity> {}

export interface YourEntityFilters extends BaseFilters {
  status?: string;
  // Add specific filters
}

export class YourService extends BaseService<
  YourEntity,
  CreateYourEntityRequest,
  UpdateYourEntityRequest,
  YourEntityFilters
> {
  constructor() {
    super({
      baseEndpoint: '/your-endpoint',
      useMockData: process.env.NODE_ENV === 'development',
      mockService: MockYourService // Optional mock service
    });
  }

  // Add custom operations
  async customOperation(id: string): Promise<YourEntity> {
    return this.customOperation<YourEntity>(`${id}/custom`, 'POST');
  }
}

export const yourService = new YourService();
```

### 2. Custom Hooks Implementation

Create feature-specific hooks using the generic `useCrud` and `useEntity` hooks:

```typescript
// src/features/your-feature/hooks/useYourEntities.ts
import { useCrud } from '../../../shared/hooks/api/useCrud';
import { yourService, YourEntity, CreateYourEntityRequest, UpdateYourEntityRequest, YourEntityFilters } from '../../../shared/api/services/YourService';

export const useYourEntities = (options = {}) => {
  const crudHook = useCrud<
    YourEntity,
    CreateYourEntityRequest,
    UpdateYourEntityRequest,
    YourEntityFilters
  >(yourService, options);

  // Add custom operations
  const customOperation = async (id: string) => {
    try {
      const result = await yourService.customOperation(id);
      await crudHook.refetch();
      return result;
    } catch (error) {
      console.error('Custom operation failed:', error);
      return null;
    }
  };

  return {
    ...crudHook,
    customOperation
  };
};
```

### 3. Component Implementation

Use the generic CRUD components for consistent UI:

```typescript
// src/features/your-feature/components/YourEntitiesTable.tsx
import React from 'react';
import { DataTable, PageHeader, FilterPanel } from '../../../shared/components/crud';
import { useYourEntities } from '../hooks/useYourEntities';

export const YourEntitiesTable: React.FC = () => {
  const {
    items,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    setPage,
    setFilters,
    remove,
    refetch
  } = useYourEntities();

  const columns = [
    // Define your columns
  ];

  const actions = [
    // Define your actions
  ];

  const filterFields = [
    // Define your filters
  ];

  return (
    <div style={{ padding: '24px', background: '#fff' }}>
      <PageHeader title="Your Entities" />
      <FilterPanel fields={filterFields} onSearch={refetch} />
      <DataTable
        data={items}
        columns={columns}
        actions={actions}
        loading={loading}
        error={error}
        pagination={{
          current: currentPage,
          total,
          pageSize,
          onChange: setPage
        }}
      />
    </div>
  );
};
```

## Benefits of This Architecture

### 1. **Consistency**
- Standardized API patterns across all modules
- Consistent error handling and loading states
- Uniform UI components and behaviors

### 2. **Reusability**
- Generic hooks work with any entity type
- Reusable UI components reduce development time
- Common patterns eliminate code duplication

### 3. **Maintainability**
- Changes to base classes affect all modules
- Easy to add new features across the system
- Clear separation of concerns

### 4. **Type Safety**
- Full TypeScript coverage
- Generic types ensure type safety
- Compile-time error detection

### 5. **Developer Experience**
- Auto-completion and IntelliSense support
- Consistent patterns reduce learning curve
- Mock data support for development

## Migration Strategy

### Phase 1: Core Infrastructure ✅
- [x] Base service classes
- [x] Generic hooks
- [x] Reusable UI components
- [x] Type definitions

### Phase 2: Property Approvals ✅
- [x] Refactored to use new architecture
- [x] Demonstrates all patterns
- [x] Full CRUD operations

### Phase 3: Other Modules
- [ ] Listings (example provided)
- [ ] Projects
- [ ] Inquiries
- [ ] Reports
- [ ] Account management

### Phase 4: Advanced Features
- [ ] Real-time updates
- [ ] Advanced caching
- [ ] Batch operations
- [ ] Export functionality

## Best Practices

1. **Always extend BaseService** for new API services
2. **Use generic hooks** instead of writing custom API logic
3. **Leverage reusable components** for consistent UI
4. **Follow naming conventions** for services, hooks, and components
5. **Add mock data** for development and testing
6. **Implement proper error handling** at all levels
7. **Use TypeScript generics** for type safety
8. **Document custom operations** and business logic

## Example Implementations

The following modules demonstrate the architecture:

- **Property Approvals**: Complete implementation with custom approve/reject operations
- **Listings**: Example with status management and pricing operations
- **Base Components**: Generic DataTable, FilterPanel, and PageHeader

## Next Steps

1. Migrate existing modules to use the new architecture
2. Add advanced features like real-time updates
3. Implement comprehensive testing
4. Add performance optimizations
5. Create developer documentation and training materials
