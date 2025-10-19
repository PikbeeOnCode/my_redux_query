import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    // Get all products (reading)
    getAllProducts: builder.query({
      query: () => "/products",
    }),
    //  get product by id 
    getProductById: builder.query({
      query:(id)=> `/products/${id}`
    }),
    //  add new product
    addNewProduct:builder.mutation({
      query:(newproduct)=>({
        url:`/products/add`,
        method:"POST",
        headers:{"content-type":"application/json"},
        body:newproduct,
      })
      }),
      //  update new product
    updateProduct:builder.mutation({
      query:({id,updatedProduct})=>({
        url:`/products/${id}`,
        method:"PUT",
        headers:{"content-type":"application/json"},
        body:updatedProduct,
      })
    }) ,

    // delete data

    deleteProduct:builder.mutation({
      query:(id)=>({
        url:`/products/${id}`,
        method:"DELETE",
      })
    }),
    // 
    
  }),
});

export const { 
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useAddNewProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation
} = productApi;
