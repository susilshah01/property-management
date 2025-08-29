import { BaseService } from '../base/BaseService';
import { PropertyApproval, CreatePropertyApprovalRequest, UpdatePropertyApprovalRequest, PropertyApprovalFilters } from '../types';

export class PropertyApprovalsService extends BaseService<
  PropertyApproval,
  CreatePropertyApprovalRequest,
  UpdatePropertyApprovalRequest,
  PropertyApprovalFilters
> {
  constructor() {
    super({
      baseEndpoint: '/property-approvals'
    });
  }

  /**
   * Approve a property approval
   */
  async approve(id: string, comment?: string): Promise<PropertyApproval> {
    return this.customOperation<PropertyApproval>(`${id}/approve`, 'POST', { comment });
  }

  /**
   * Reject a property approval
   */
  async reject(id: string, reason?: string): Promise<PropertyApproval> {
    return this.customOperation<PropertyApproval>(`${id}/reject`, 'POST', { reason });
  }

  /**
   * Get approval statistics
   */
  async getStats(): Promise<{
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  }> {
    return this.customOperation<any>('stats', 'GET');
  }
}

// Export singleton instance
export const propertyApprovalsService = new PropertyApprovalsService();
