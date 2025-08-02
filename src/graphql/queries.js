import { gql } from "@apollo/client";

// Fetch all guitar brands (Page 1: Brands)
export const GET_BRANDS = gql`
  query GetBrands {
    brands {
      id
      name
      logo
    }
  }
`;

// Fetch guitar models by brand (Page 2: Models)
export const GET_MODELS = gql`
  query GetModels($brandId: ID!) {
    models(brandId: $brandId) {
      id
      name
      price
      type
      image
    }
  }
`;

// Fetch guitar details by model (Page 3: Guitar Details)
export const GET_GUITAR_DETAILS = gql`
  query GetGuitarDetails($modelId: ID!) {
    guitar(id: $modelId) {
      id
      name
      price
      specs {
        key
        value
      }
      musicians {
        id
        name
        image
      }
    }
  }
`;
