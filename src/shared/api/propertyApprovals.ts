import { api } from './client';
import {
  PropertyApproval,
  CreatePropertyApprovalRequest,
  UpdatePropertyApprovalRequest,
  PropertyApprovalFilters,
  PropertyApprovalListParams,
  PaginatedResponse,
  ApiResponse
} from './types';

const ENDPOINTS = {
  PROPERTY_APPROVALS: '/property-approvals',
  PROPERTY_APPROVAL_BY_ID: (id: string) => `/property-approvals/${id}`,
  APPROVE_PROPERTY: (id: string) => `/property-approvals/${id}/approve`,
  REJECT_PROPERTY: (id: string) => `/property-approvals/${id}/reject`
};

export class PropertyApprovalsApi {
  /**
   * Get paginated list of property approvals with optional filters
   */
  static async getPropertyApprovals(
    params: PropertyApprovalListParams = {}
  ): Promise<PaginatedResponse<PropertyApproval>> {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', filters = {} } = params;
    
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      sortBy,
      sortOrder,
      ...Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== undefined && value !== '')
      )
    });

    const response = await api.get<PaginatedResponse<PropertyApproval>>(
      `${ENDPOINTS.PROPERTY_APPROVALS}?${queryParams}`
    );
    return response.data;
  }

  /**
   * Get a single property approval by ID
   */
  static async getPropertyApprovalById(id: string): Promise<PropertyApproval> {
    const response = await api.get<ApiResponse<PropertyApproval>>(
      ENDPOINTS.PROPERTY_APPROVAL_BY_ID(id)
    );
    return response.data.data;
  }

  /**
   * Create a new property approval
   */
  static async createPropertyApproval(
    data: CreatePropertyApprovalRequest
  ): Promise<PropertyApproval> {
    const response = await api.post<ApiResponse<PropertyApproval>>(
      ENDPOINTS.PROPERTY_APPROVALS,
      data
    );
    return response.data.data;
  }

  /**
   * Update an existing property approval
   */
  static async updatePropertyApproval(
    id: string,
    data: UpdatePropertyApprovalRequest
  ): Promise<PropertyApproval> {
    const response = await api.put<ApiResponse<PropertyApproval>>(
      ENDPOINTS.PROPERTY_APPROVAL_BY_ID(id),
      data
    );
    return response.data.data;
  }

  /**
   * Delete a property approval
   */
  static async deletePropertyApproval(id: string): Promise<void> {
    await api.delete(ENDPOINTS.PROPERTY_APPROVAL_BY_ID(id));
  }

  /**
   * Approve a property approval
   */
  static async approveProperty(id: string, comment?: string): Promise<PropertyApproval> {
    const response = await api.post<ApiResponse<PropertyApproval>>(
      ENDPOINTS.APPROVE_PROPERTY(id),
      { comment }
    );
    return response.data.data;
  }

  /**
   * Reject a property approval
   */
  static async rejectProperty(id: string, reason?: string): Promise<PropertyApproval> {
    const response = await api.post<ApiResponse<PropertyApproval>>(
      ENDPOINTS.REJECT_PROPERTY(id),
      { reason }
    );
    return response.data.data;
  }
}

// Export individual functions for easier importing
export const {
  getPropertyApprovals,
  getPropertyApprovalById,
  createPropertyApproval,
  updatePropertyApproval,
  deletePropertyApproval,
  approveProperty,
  rejectProperty
} = PropertyApprovalsApi;
