import { create } from "zustand";

const API_URL = "https://6b1954f2024dcaf4a4c223ab.mockapi.io/velqor-products"

const useProductsStore = create((set) => ({
    products: [],
    loading: true,
    error: "",
    deletingId: null,

    fetchProducts: async () => {
        try {
            set({
                loading: true,
                error: "",
            })

            const response = await fetch(API_URL)

            if (!response.ok) {
                throw new Error("Failed to load products.")
            }

            const data = await response.json()

            set({
                products: Array.isArray(data) ? data : []
            })
        } catch (error) {
            set({
                error: error.message || "Something went wrong."
            })
        } finally {
            set({ loading: false })
        }
    },

    deleteProduct: async (id) => {
        try {
            set({
                deletingId: id,
                error: "",
            })

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            })

            if (!response.ok) {
                throw new Error("Could not delete this product.")
            }

            set((state) => ({
                products: state.products.filter(
                    (product) => String(product.id) !== String(id)
                )
            }))

            return true

        } catch (error) {
            set({
                error: error.message || "Failed to delete product."
            })

            return false

        } finally {
            set({ deletingId: null })
        }
    },

    clearError: () => set({ error: "" })

}))

export default useProductsStore