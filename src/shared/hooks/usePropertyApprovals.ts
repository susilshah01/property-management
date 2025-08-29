import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import {
  PropertyApproval,
  PropertyApprovalListParams,
  PaginatedResponse,
  CreatePropertyApprovalRequest,
  UpdatePropertyApprovalRequest
} from '../api/types';
import { PropertyApprovalsApi } from '../api/propertyApprovals';

export interface UsePropertyApprovalsReturn {
  approvals: PropertyApproval[];
  loading: boolean;
  error: string | null;
  total: number;
  currentPage: number;
  totalPages: number;
  refetch: () => Promise<void>;
  createApproval: (data: CreatePropertyApprovalRequest) => Promise<PropertyApproval | null>;
  updateApproval: (id: string, data: UpdatePropertyApprovalRequest) => Promise<PropertyApproval | null>;
  deleteApproval: (id: string) => Promise<boolean>;
  approveProperty: (id: string, comment?: string) => Promise<PropertyApproval | null>;
  rejectProperty: (id: string, reason?: string) => Promise<PropertyApproval | null>;
}

export const usePropertyApprovals = (
  params: PropertyApprovalListParams = {}
): UsePropertyApprovalsReturn => {
  const [approvals, setApprovals] = useState<PropertyApproval[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paginationData, setPaginationData] = useState({
    total: 0,
    currentPage: 1,
    totalPages: 0
  });

  const fetchApprovals = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response: PaginatedResponse<PropertyApproval> = await PropertyApprovalsApi.getPropertyApprovals(params);
      setApprovals(response.data);
      setPaginationData({
        total: response.total,
        currentPage: response.page,
        totalPages: response.totalPages
      });
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch property approvals';
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [params]);

  const createApproval = useCallback(async (data: CreatePropertyApprovalRequest): Promise<PropertyApproval | null> => {
    try {
      const newApproval = await PropertyApprovalsApi.createPropertyApproval(data);
      message.success('Property approval created successfully');
      await fetchApprovals(); // Refresh the list
      return newApproval;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create property approval';
      message.error(errorMessage);
      return null;
    }
  }, [fetchApprovals]);

  const updateApproval = useCallback(async (id: string, data: UpdatePropertyApprovalRequest): Promise<PropertyApproval | null> => {
    try {
      const updatedApproval = await PropertyApprovalsApi.updatePropertyApproval(id, data);
      message.success('Property approval updated successfully');
      await fetchApprovals(); // Refresh the list
      return updatedApproval;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update property approval';
      message.error(errorMessage);
      return null;
    }
  }, [fetchApprovals]);

  const deleteApproval = useCallback(async (id: string): Promise<boolean> => {
    try {
      await PropertyApprovalsApi.deletePropertyApproval(id);
      message.success('Property approval deleted successfully');
      await fetchApprovals(); // Refresh the list
      return true;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete property approval';
      message.error(errorMessage);
      return false;
    }
  }, [fetchApprovals]);

  const approveProperty = useCallback(async (id: string, comment?: string): Promise<PropertyApproval | null> => {
    try {
      const approvedProperty = await PropertyApprovalsApi.approveProperty(id, comment);
      message.success('Property approved successfully');
      await fetchApprovals(); // Refresh the list
      return approvedProperty;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to approve property';
      message.error(errorMessage);
      return null;
    }
  }, [fetchApprovals]);

  const rejectProperty = useCallback(async (id: string, reason?: string): Promise<PropertyApproval | null> => {
    try {
      const rejectedProperty = await PropertyApprovalsApi.rejectProperty(id, reason);
      message.success('Property rejected successfully');
      await fetchApprovals(); // Refresh the list
      return rejectedProperty;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to reject property';
      message.error(errorMessage);
      return null;
    }
  }, [fetchApprovals]);

  useEffect(() => {
    fetchApprovals();
  }, [fetchApprovals]);

  return {
    approvals,
    loading,
    error,
    total: paginationData.total,
    currentPage: paginationData.currentPage,
    totalPages: paginationData.totalPages,
    refetch: fetchApprovals,
    createApproval,
    updateApproval,
    deleteApproval,
    approveProperty,
    rejectProperty
  };
};
