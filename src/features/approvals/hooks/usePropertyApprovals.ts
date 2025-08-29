import { useCrud } from '../../../shared/hooks/api/useCrud';
import { propertyApprovalsService } from '../../../shared/api/services/PropertyApprovalsService';
import {
  PropertyApproval,
  CreatePropertyApprovalRequest,
  UpdatePropertyApprovalRequest,
  PropertyApprovalFilters,
  ListParams
} from '../../../shared/api/types';

export interface UsePropertyApprovalsOptions {
  initialParams?: ListParams<PropertyApprovalFilters>;
  autoFetch?: boolean;
}

export const usePropertyApprovals = (options: UsePropertyApprovalsOptions = {}) => {
  const crudHook = useCrud<
    PropertyApproval,
    CreatePropertyApprovalRequest,
    UpdatePropertyApprovalRequest,
    PropertyApprovalFilters
  >(propertyApprovalsService, options);

  // Add custom operations specific to property approvals
  const approve = async (id: string, comment?: string): Promise<PropertyApproval | null> => {
    try {
      const result = await propertyApprovalsService.approve(id, comment);
      await crudHook.refetch(); // Refresh the list
      return result;
    } catch (error) {
      console.error('Failed to approve property:', error);
      return null;
    }
  };

  const reject = async (id: string, reason?: string): Promise<PropertyApproval | null> => {
    try {
      const result = await propertyApprovalsService.reject(id, reason);
      await crudHook.refetch(); // Refresh the list
      return result;
    } catch (error) {
      console.error('Failed to reject property:', error);
      return null;
    }
  };

  return {
    ...crudHook,
    approve,
    reject
  };
};
