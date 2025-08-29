import { useCrud } from '../../../shared/hooks/api/useCrud';
import { listingsService, Listing, CreateListingRequest, UpdateListingRequest, ListingFilters } from '../../../shared/api/services/ListingsService';
import { ListParams } from '../../../shared/api/base/types';

export interface UseListingsOptions {
  initialParams?: ListParams<ListingFilters>;
  autoFetch?: boolean;
}

export const useListings = (options: UseListingsOptions = {}) => {
  const crudHook = useCrud<
    Listing,
    CreateListingRequest,
    UpdateListingRequest,
    ListingFilters
  >(listingsService, options);

  // Add custom operations specific to listings
  const markAsSold = async (id: string): Promise<Listing | null> => {
    try {
      const result = await listingsService.markAsSold(id);
      await crudHook.refetch();
      return result;
    } catch (error) {
      console.error('Failed to mark listing as sold:', error);
      return null;
    }
  };

  const markAsRented = async (id: string): Promise<Listing | null> => {
    try {
      const result = await listingsService.markAsRented(id);
      await crudHook.refetch();
      return result;
    } catch (error) {
      console.error('Failed to mark listing as rented:', error);
      return null;
    }
  };

  const activate = async (id: string): Promise<Listing | null> => {
    try {
      const result = await listingsService.activate(id);
      await crudHook.refetch();
      return result;
    } catch (error) {
      console.error('Failed to activate listing:', error);
      return null;
    }
  };

  const deactivate = async (id: string): Promise<Listing | null> => {
    try {
      const result = await listingsService.deactivate(id);
      await crudHook.refetch();
      return result;
    } catch (error) {
      console.error('Failed to deactivate listing:', error);
      return null;
    }
  };

  return {
    ...crudHook,
    markAsSold,
    markAsRented,
    activate,
    deactivate
  };
};
