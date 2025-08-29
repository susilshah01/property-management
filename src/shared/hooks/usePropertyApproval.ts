import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { PropertyApproval, UpdatePropertyApprovalRequest } from '../api/types';
import { PropertyApprovalsApi } from '../api/propertyApprovals';

export interface UsePropertyApprovalReturn {
  approval: PropertyApproval | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateApproval: (data: UpdatePropertyApprovalRequest) => Promise<PropertyApproval | null>;
  deleteApproval: () => Promise<boolean>;
  approveProperty: (comment?: string) => Promise<PropertyApproval | null>;
  rejectProperty: (reason?: string) => Promise<PropertyApproval | null>;
}

export const usePropertyApproval = (id: string): UsePropertyApprovalReturn => {
  const [approval, setApproval] = useState<PropertyApproval | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApproval = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await PropertyApprovalsApi.getPropertyApprovalById(id);
      setApproval(response);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch property approval';
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const updateApproval = useCallback(async (data: UpdatePropertyApprovalRequest): Promise<PropertyApproval | null> => {
    if (!id) return null;
    
    try {
      const updatedApproval = await PropertyApprovalsApi.updatePropertyApproval(id, data);
      setApproval(updatedApproval);
      message.success('Property approval updated successfully');
      return updatedApproval;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update property approval';
      message.error(errorMessage);
      return null;
    }
  }, [id]);

  const deleteApproval = useCallback(async (): Promise<boolean> => {
    if (!id) return false;
    
    try {
      await PropertyApprovalsApi.deletePropertyApproval(id);
      message.success('Property approval deleted successfully');
      return true;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete property approval';
      message.error(errorMessage);
      return false;
    }
  }, [id]);

  const approveProperty = useCallback(async (comment?: string): Promise<PropertyApproval | null> => {
    if (!id) return null;
    
    try {
      const approvedProperty = await PropertyApprovalsApi.approveProperty(id, comment);
      setApproval(approvedProperty);
      message.success('Property approved successfully');
      return approvedProperty;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to approve property';
      message.error(errorMessage);
      return null;
    }
  }, [id]);

  const rejectProperty = useCallback(async (reason?: string): Promise<PropertyApproval | null> => {
    if (!id) return null;
    
    try {
      const rejectedProperty = await PropertyApprovalsApi.rejectProperty(id, reason);
      setApproval(rejectedProperty);
      message.success('Property rejected successfully');
      return rejectedProperty;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to reject property';
      message.error(errorMessage);
      return null;
    }
  }, [id]);

  useEffect(() => {
    fetchApproval();
  }, [fetchApproval]);

  return {
    approval,
    loading,
    error,
    refetch: fetchApproval,
    updateApproval,
    deleteApproval,
    approveProperty,
    rejectProperty
  };
};
