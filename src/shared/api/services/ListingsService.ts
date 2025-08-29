import { BaseService } from '../base/BaseService';
import { BaseEntity, CreateRequest, UpdateRequest, BaseFilters } from '../base/types';

// Listings-specific types
export interface Listing extends BaseEntity {
  title: string;
  description: string;
  price: number;
  location: string;
  propertyType: 'apartment' | 'villa' | 'studio' | 'townhouse';
  bedrooms: number;
  bathrooms: number;
  area: number;
  status: 'active' | 'inactive' | 'sold' | 'rented';
  images: string[];
  features: string[];
  agentId: string;
  agentName: string;
}

export interface CreateListingRequest {
  title: string;
  description: string;
  price: number;
  location: string;
  propertyType: 'apartment' | 'villa' | 'studio' | 'townhouse';
  bedrooms: number;
  bathrooms: number;
  area: number;
  status?: 'active' | 'inactive' | 'sold' | 'rented';
  images?: string[];
  features?: string[];
  agentId: string;
  agentName: string;
}

export interface UpdateListingRequest extends UpdateRequest<Listing> {}

export interface ListingFilters extends BaseFilters {
  propertyType?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  location?: string;
  agentId?: string;
}


export class ListingsService extends BaseService<
  Listing,
  CreateListingRequest,
  UpdateListingRequest,
  ListingFilters
> {
  constructor() {
    super({
      baseEndpoint: '/listings'
    });
  }

  /**
   * Mark listing as sold
   */
  async markAsSold(id: string): Promise<Listing> {
    return this.update(id, { status: 'sold' });
  }

  /**
   * Mark listing as rented
   */
  async markAsRented(id: string): Promise<Listing> {
    return this.update(id, { status: 'rented' });
  }

  /**
   * Activate listing
   */
  async activate(id: string): Promise<Listing> {
    return this.update(id, { status: 'active' });
  }

  /**
   * Deactivate listing
   */
  async deactivate(id: string): Promise<Listing> {
    return this.update(id, { status: 'inactive' });
  }
}

// Export singleton instance
export const listingsService = new ListingsService();
