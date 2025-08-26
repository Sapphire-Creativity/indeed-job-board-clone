import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",

  async ({ keywords = "", location = "" }, thunkAPI) => {
    const query =
      [keywords, location].filter(Boolean).join(" in ") ||
      "developer jobs in chicago";

    try {
      const response = await axiosClient.get("/search", {
        params: {
          query,
          // page: "1",
          // num_pages: "1",
          // country: "us",
          date_posted: "all",
        },
        signal: thunkAPI.signal,
      });

      return (response.data?.data || []).map((job) => ({
        id: job.job_id,
        title: job.job_title,
        company: job.employer_name,
        location: `${job.job_city || ""}, ${job.job_country || ""}`,
        salary: {
          text: job.job_min_salary
            ? `$${job.job_min_salary} - ${job.job_max_salary || ""}`
            : "Not specified",
        },
        job_types: job.job_employment_type,
        description: job.job_description,

        employment_type: job.job_employment_type,
        posted_at: job.job_posted_at_datetime_utc,
        apply_link: job.job_apply_link,
        job_highlights: job.job_highlights,
      }));
    } catch (err) {
      const message =
        err.response?.data?.message || err.response?.data?.error || err.message;
      return thunkAPI.rejectWithValue(message);
    }
  }

  // console.log("API RESPONSE: ", response.data);
);

export const fetchJobById = createAsyncThunk(
  "jobs/fetchJobsbyId",
  async (id, thunkAPI) => {
    try {
      const response = await axiosClient.get("/job-details", {
        params: { job_id: id },
        signal: thunkAPI.signal,
      });
      const item = (response.data?.data || [])[0];
      if (!item) {
        return thunkAPI.rejectWithValue("Job not found");
      }
      return {
        id: item.job_id,
        title: item.job_title,
        company: item.employer_name,
        location: [item.job_city, item.job_country].filter(Boolean).join(", "),
        salary: {
          text: item.job_min_salary
            ? `$${item.job_min_salary} - ${item.job_max_salary || ""}`
            : "Not specified",
        },
        job_types: item.job_employment_type,
        description: item.job_description,
        employment_type: item.job_employment_type,
        posted_at: item.job_posted_at_datetime_utc,
        apply_link: item.job_apply_link,
        job_highlights: item.job_highlights,
      };
    } catch (err) {
      const message =
        err.response?.data?.message || err.response?.data?.error || err.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const jobSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    selectedJob: null,
    status: "idle",
    error: null,
  },

  reducers: {
    setSelectedJob(state, action) {
      state.selectedJob = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // single job
      .addCase(fetchJobById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedJob = action.payload;
      })
      .addCase(fetchJobById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});
export const { setSelectedJob } = jobSlice.actions;
export default jobSlice.reducer;
