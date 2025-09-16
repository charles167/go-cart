import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

// Thunk to fetch addresses
export const fetchAddress = createAsyncThunk(
  'address/fetchAddress',
  async ({ getToken }, thunkAPI) => {
    try {
      const token = await getToken();
      const { data } = await axios.get('/api/address', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Backend returns { addresses: [...] }
      return data?.addresses || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

const addressSlice = createSlice({
  name: 'address',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    addAddress: (state, action) => {
      state.list.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch addresses';
      });
  },
});

export const { addAddress } = addressSlice.actions;
export default addressSlice.reducer;
