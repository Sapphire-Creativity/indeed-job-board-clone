import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoLink } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";

import { fetchJobById, setSelectedJob } from "../slices/jobsSlice";
const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    jobs,
    selectedJob: job,
    status,
    error,
  } = useSelector((state) => state.jobs);

  useEffect(() => {
    // if job already in list, use it immediately
    const fromList = jobs.find((j) => String(j.id) === String(id));
    if (fromList) {
      dispatch(setSelectedJob(fromList));
    } else {
      dispatch(fetchJobById(id));
    }
  }, [id, jobs, dispatch]);

  if (status === "loading" && !job) {
    return <div className="p-6">Loading...</div>;
  }

  if (error && !job) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-xl font-semibold text-red-500">Job not found</h2>
      </div>
    );
  }
  return (
    <div className="p-10 bg-white shadow-md rounded-lg">
      {/*  */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h1>
        <p className="text-gray-600 mb-1">
          {job.company} • {job.location}
        </p>
        <span className="inline-block mb-4 px-3 py-1 text-sm bg-green-100 text-green-700 font-semibold rounded-full">
          From {job.salary.text}
        </span>

        {/*  */}

        <div className="flex items-center gap-2 my-8">
          <button className="btn-primary">Apply Now</button>
          <button className="bg-gray-200 p-3 rounded-lg hover:bg-gray-300">
            {" "}
            <IoBookmarkOutline className="text-2xl text-gray-500 hover:text-blue-600 cursor-pointer" />
          </button>
          <button className="bg-gray-200 p-3 rounded-lg hover:bg-gray-300">
            {" "}
            <IoLink className="text-2xl text-gray-500 hover:text-blue-600 cursor-pointer" />
          </button>
        </div>
      </div>

      <div className="text-gray-700 leading-relaxed ">
        <h2>Job Details</h2>

        <p>Here’s how the job details align with your profile.</p>
        <p>{job.description}</p>

        {/* Example responsibilities */}
        <ul className="list-disc pl-6 space-y-2 flex flex-col ">
          <li>Lead and manage team responsibilities</li>
          <li>Collaborate with stakeholders</li>
          <li>Maintain high-quality code</li>
        </ul>
      </div>

      <button className="btn-primary mt-6">Apply Now</button>
    </div>
  );
};

export default JobDetails;
