import { useEntity } from '../../../shared/hooks/api/useEntity';
import { propertyApprovalsService } from '../../../shared/api/services/PropertyApprovalsService';
import {
  PropertyApproval,
  CreatePropertyApprovalRequest,
  UpdatePropertyApprovalRequest,
  PropertyApprovalFilters
} from '../../../shared/api/types';

export interface UsePropertyApprovalOptions {
  autoFetch?: boolean;
}

export const usePropertyApproval = (id: string, options: UsePropertyApprovalOptions = {}) => {
  const entityHook = useEntity<
    PropertyApproval,
    CreatePropertyApprovalRequest,
    UpdatePropertyApprovalRequest,
    PropertyApprovalFilters
  >(propertyApprovalsService, id, options);

  // Add custom operations specific to property approvals
  const approve = async (comment?: string): Promise<PropertyApproval | null> => {
    if (!id) return null;
    
    try {
      const result = await propertyApprovalsService.approve(id, comment);
      entityHook.setEntity(result); // Update local state
      return result;
    } catch (error) {
      console.error('Failed to approve property:', error);
      return null;
    }
  };

  const reject = async (reason?: string): Promise<PropertyApproval | null> => {
    if (!id) return null;
    
    try {
      const result = await propertyApprovalsService.reject(id, reason);
      entityHook.setEntity(result); // Update local state
      return result;
    } catch (error) {
      console.error('Failed to reject property:', error);
      return null;
    }
  };

  return {
    ...entityHook,
    approve,
    reject
  };
};
