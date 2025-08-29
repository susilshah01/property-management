// Common API response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Property Approval specific types
export interface PropertyApproval {
  id: string;
  propertyName: string;
  location: string;
  propertyType: 'apartment' | 'villa' | 'studio' | 'townhouse';
  developerName: string;
  dateSubmitted: string;
  status: 'pending' | 'approved' | 'rejected';
  mainImage: string;
  description?: string;
  additionalDescription?: string;
  amenities?: Amenity[];
  galleryImages?: string[];
  mapImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Amenity {
  icon: string;
  name: string;
}

export interface CreatePropertyApprovalRequest {
  propertyName: string;
  location: string;
  propertyType: 'apartment' | 'villa' | 'studio' | 'townhouse';
  developerName: string;
  mainImage: string;
  description?: string;
  additionalDescription?: string;
  amenities?: Amenity[];
  galleryImages?: string[];
  mapImage?: string;
}

export interface UpdatePropertyApprovalRequest extends Partial<CreatePropertyApprovalRequest> {
  status?: 'pending' | 'approved' | 'rejected';
}

export interface PropertyApprovalFilters {
  search?: string;
  developerName?: string;
  propertyType?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface PropertyApprovalListParams extends PaginationParams {
  filters?: PropertyApprovalFilters;
}

// Generic list params type
export interface ListParams<T = any> extends PaginationParams {
  filters?: T;
}
