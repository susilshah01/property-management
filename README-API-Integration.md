# Property Approvals API Integration

This document provides comprehensive documentation for the Property Approvals API integration implementation.

## Overview

The Property Approvals API integration provides full CRUD (Create, Read, Update, Delete) operations for managing property approvals, including request/response handling and comprehensive error management.

## Architecture

### Core Components

1. **API Client** (`src/shared/api/client.ts`)
   - Axios-based HTTP client with interceptors
   - Global error handling
   - Authentication token management
   - Environment-specific configuration

2. **API Service** (`src/shared/api/propertyApprovals.ts`)
   - Property Approvals CRUD operations
   - Automatic fallback to mock data in development
   - Type-safe API calls

3. **Custom Hooks** (`src/shared/hooks/`)
   - `usePropertyApprovals` - List management with pagination and filtering
   - `usePropertyApproval` - Single item management

4. **Mock Service** (`src/shared/api/mockService.ts`)
   - Development testing with realistic data
   - Simulated API delays for testing loading states

## API Operations

### 1. Get Property Approvals (List)
```typescript
const { approvals, loading, error, total } = usePropertyApprovals({
  page: 1,
  limit: 10,
  filters: {
    search: 'apartment',
    status: 'pending',
    developerName: 'UrbanNest'
  },
  sortBy: 'createdAt',
  sortOrder: 'desc'
});
```

### 2. Get Single Property Approval
```typescript
const { approval, loading, error } = usePropertyApproval('approval-id');
```

### 3. Create Property Approval
```typescript
const { createApproval } = usePropertyApprovals();

const newApproval = await createApproval({
  propertyName: '2BR Apartment',
  location: 'Dubai Marina',
  propertyType: 'apartment',
  developerName: 'Developer Name',
  mainImage: 'https://example.com/image.jpg',
  description: 'Property description'
});
```

### 4. Update Property Approval
```typescript
const { updateApproval } = usePropertyApproval('approval-id');

const updated = await updateApproval({
  propertyName: 'Updated Name',
  status: 'approved'
});
```

### 5. Delete Property Approval
```typescript
const { deleteApproval } = usePropertyApprovals();
const success = await deleteApproval('approval-id');
```

### 6. Approve/Reject Property
```typescript
const { approveProperty, rejectProperty } = usePropertyApproval('approval-id');

// Approve
const approved = await approveProperty('Looks good!');

// Reject
const rejected = await rejectProperty('Missing documents');
```

## Error Handling

### Global Error Interceptor
The API client includes a comprehensive error interceptor that handles:

- **401 Unauthorized**: Clears auth token and shows login message
- **403 Forbidden**: Shows access denied message
- **404 Not Found**: Shows resource not found message
- **422 Validation Error**: Shows validation error details
- **500 Server Error**: Shows generic server error message
- **Network Errors**: Shows connection error message

### Component-Level Error Handling
Each hook provides error states and automatic error messaging:

```typescript
const { error, refetch } = usePropertyApprovals();

if (error) {
  return (
    <Alert
      message="Error Loading Data"
      description={error}
      type="error"
      action={<Button onClick={refetch}>Retry</Button>}
    />
  );
}
```

## Loading States

All operations include loading states for better UX:

```typescript
const { loading, approvals } = usePropertyApprovals();

return (
  <Spin spinning={loading}>
    <Table dataSource={approvals} />
  </Spin>
);
```

## Type Safety

Full TypeScript support with comprehensive type definitions:

```typescript
interface PropertyApproval {
  id: string;
  propertyName: string;
  location: string;
  propertyType: 'apartment' | 'villa' | 'studio' | 'townhouse';
  developerName: string;
  dateSubmitted: string;
  status: 'pending' | 'approved' | 'rejected';
  mainImage: string;
  description?: string;
  // ... more fields
}
```

## Development Mode

In development mode, the API automatically uses mock data:

- Realistic property approval data
- Simulated API delays (500-1500ms)
- Full CRUD operations on mock data
- Filtering and pagination support

## Production Configuration

For production deployment:

1. Update `baseURL` in `src/shared/api/client.ts`
2. Configure authentication endpoints
3. Set `NODE_ENV=production` to disable mock data
4. Implement real API endpoints matching the expected interface

## Usage Examples

### Basic List Component
```typescript
import { usePropertyApprovals } from '../../shared/hooks/usePropertyApprovals';

const PropertyApprovalsList = () => {
  const { approvals, loading, error } = usePropertyApprovals();

  if (loading) return <Spin />;
  if (error) return <Alert type="error" message={error} />;

  return (
    <Table 
      dataSource={approvals}
      columns={columns}
    />
  );
};
```

### Detailed View Component
```typescript
import { usePropertyApproval } from '../../shared/hooks/usePropertyApproval';

const PropertyApprovalDetail = ({ id }) => {
  const { 
    approval, 
    loading, 
    error, 
    approveProperty, 
    rejectProperty 
  } = usePropertyApproval(id);

  const handleApprove = async () => {
    await approveProperty('Approved by admin');
  };

  const handleReject = async () => {
    await rejectProperty('Missing documentation');
  };

  if (loading) return <Spin />;
  if (error) return <Alert type="error" message={error} />;
  if (!approval) return <Alert type="warning" message="Not found" />;

  return (
    <div>
      <h1>{approval.propertyName}</h1>
      <p>{approval.description}</p>
      <Button onClick={handleApprove}>Approve</Button>
      <Button onClick={handleReject}>Reject</Button>
    </div>
  );
};
```

## Testing

The mock service provides comprehensive testing capabilities:

- All CRUD operations
- Realistic data and delays
- Error simulation
- Filtering and pagination
- Status changes (approve/reject)

## Best Practices

1. **Always handle loading states** - Show spinners or skeleton loaders
2. **Implement error boundaries** - Catch and display errors gracefully
3. **Use optimistic updates** - Update UI immediately, revert on error
4. **Implement retry mechanisms** - Allow users to retry failed operations
5. **Cache data appropriately** - Use React Query or similar for advanced caching
6. **Validate data** - Ensure data integrity before API calls

## Future Enhancements

- Real-time updates with WebSocket integration
- Advanced caching with React Query
- Offline support with service workers
- Batch operations for multiple approvals
- Advanced filtering with date ranges and complex queries
- Export functionality for approval reports
