import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Navbar from "../components/Navbar";

import { IoBookmarkOutline } from "react-icons/io5";
import { TbCancel } from "react-icons/tb";
import { IoIosCheckmark } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchJobs } from "../slices/jobsSlice";

/* ---------------- Loading Skeleton ---------------- */
const JobSkeleton = () => (
  <div className="px-3 md:px-6 py-8 border rounded-xl bg-white shadow-sm transition-all duration-300 flex flex-col gap-4 mb-6">
    <div className="flex justify-between items-start">
      <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
      <div className="h-6 w-6 bg-gray-200 rounded animate-pulse" />
    </div>
    <div className="flex justify-between items-center">
      <div className="space-y-2 w-3/4">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
      </div>
      <div className="h-6 w-6 bg-gray-200 rounded animate-pulse" />
    </div>
    <div className="flex items-center gap-3">
      <div className="h-6 bg-gray-200 rounded-full w-1/3 animate-pulse" />
      <div className="h-6 bg-gray-200 rounded-full w-1/4 animate-pulse" />
    </div>
  </div>
);

function BottomSheet({ job, onClose }) {
  const navigate = useNavigate();
  const contentRef = useRef(null);

  // ESC to close
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const node = (
    <div
      className="fixed inset-0 z-[1000] flex items-end md:hidden pointer-events-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bottom-sheet-title"
    >
      {/* Transparent, non-blocking overlay (keeps page scrollable/clickable) */}
      <div
        className="absolute inset-0"
        style={{
          pointerEvents: "none",
          background: "rgba(0,0,0,0.06)",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
        }}
      />

      {/* Sheet */}
      <div
        className="
          relative z-[1001] w-full max-h-[85vh]
          bg-white rounded-t-2xl shadow-xl p-5 pt-6
          animate-sheet-in
          pointer-events-auto
          overscroll-contain
        "
        style={{ scrollBehavior: "smooth" }}
      >
        {/* Grab handle */}
        <div className="absolute left-1/2 top-2 -translate-x-1/2 h-1.5 w-16 rounded-full bg-gray-300" />

        <button
          onClick={onClose}
          type="button"
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-xl"
          aria-label="Close"
          title="Close"
        >
          ✕
        </button>

        <h3
          id="bottom-sheet-title"
          className="text-xl font-semibold text-gray-800 mb-2"
        >
          {job.title}
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          {job.company} • {job.location}
        </p>
        <span className="inline-block mb-3 px-3 py-1 text-sm bg-green-100 text-green-700 font-semibold rounded-full">
          From {job.salary.text}
        </span>

        {/* Scrollable content area */}
        <div
          ref={contentRef}
          className="overflow-y-auto pr-2 max-h-[50vh] mb-4"
          style={{ scrollBehavior: "smooth" }}
        >
          <p className="text-sm text-gray-700 leading-relaxed">
            {job.description ||
              "No detailed description available for this job."}
          </p>
        </div>

        <button
          onClick={() => navigate(`/job/${job.id}`)}
          type="button"
          className="btn-primary w-full"
        >
          View Details
        </button>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes sheetIn {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
        .animate-sheet-in {
          animation: sheetIn 0.3s ease-out both;
        }
      `}</style>
    </div>
  );

  return createPortal(node, document.body);
}

/* ---------------- Home ---------------- */
const Home = () => {
  const [selectedJobPreview, setSelectedJobPreview] = useState(null);
  const previewPanelRef = useRef(null);
  const navigate = useNavigate();

  const [keywords, setKeywords] = useState("");
  const [location, setLocation] = useState("");

  const dispatch = useDispatch();
  const { jobs, status, error } = useSelector((state) => state.jobs);

  // useEffect(() => {
  //   if (status === "idle") {
  //     dispatch(fetchJobs({ query: "developer jobs in chicago" }));
  //   }
  // }, [status, dispatch]);

  // Scroll preview panel to top on job change (desktop)
  useEffect(() => {
    if (selectedJobPreview && previewPanelRef.current) {
      previewPanelRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedJobPreview]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(fetchJobs({ keywords, location }));
  };
  return (
    <>
      {/* Optional Nav (keeps layout nice with fixed search) */}
      <Navbar />

      {/* ------ Fixed Search Bar ------ */}
      <div className="w-full z-20 fixed mt-15 ">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <form
            onSubmit={handleSubmit}
            className="flex items-center justify-center gap-3 bg-white shadow-softer rounded-lg px-4 py-2 w-full"
          >
            <input
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              type="text"
              placeholder="Job title, keyword, or company"
              className="input flex-1 border-none focus:ring-0 rounded-full p-4 text-sm"
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              type="text"
              placeholder="City, state, zip code, or remote"
              className="input flex-1 border-none focus:ring-0 rounded-full p-4 text-sm"
            />
            <button
              type="submit"
              className="btn-primary rounded-full px-6 py-2 text-sm font-medium"
            >
              {status === "loading" ? "Searching.." : "Find jobs"}
            </button>
          </form>
        </div>
      </div>

      <div className="pt-28 md:pt-28 p-0 md:p-10">
        <div className="pl-5 mb-6">
          <h3 className="text-xl font-semibold">Jobs for you</h3>
          <p className="text-sm text-gray-600">
            Jobs based on your activity on Indeed
          </p>
        </div>

        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 p-4 items-start">
          {/* -------- Job List (scrolls with page) -------- */}
          <div className="md:col-span-2">
            {status === "loading" && (
              <>
                <JobSkeleton />
                <JobSkeleton />
                <JobSkeleton />
              </>
            )}

            {status === "failed" && (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg">
                <p>Error: {error}</p>
                <button
                  onClick={() =>
                    dispatch(fetchJobs({ query: "developer jobs in chicago" }))
                  }
                  type="button"
                  className="mt-2 px-4 py-2 bg-red-600 text-white rounded-md text-sm"
                >
                  Try Again
                </button>
              </div>
            )}

            {status === "succeeded" &&
              jobs.map((jobData) => (
                <div
                  onClick={() => setSelectedJobPreview(jobData)}
                  key={jobData.id}
                  className={`px-3 md:px-6 py-8 border rounded-xl bg-white shadow-sm transition-all duration-300 flex flex-col gap-4 mb-6 cursor-pointer ${
                    selectedJobPreview?.id === jobData.id
                      ? "border-blue-500 shadow-md ring-2 ring-blue-100"
                      : "border-gray-200 hover:shadow-md"
                  }`}
                >
                  {/* Title + Save */}
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-gray-800 text-lg md:text-xl hover:text-blue-600">
                      {jobData.title}
                    </h4>
                    <IoBookmarkOutline className="text-2xl text-gray-500 hover:text-blue-600" />
                  </div>

                  {/* Company + Location + Cancel */}
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600 space-y-0.5">
                      <p className="font-medium">{jobData.company}</p>
                      <p>{jobData.location}</p>
                    </div>
                    <TbCancel className="text-2xl text-gray-400 hover:text-red-500" />
                  </div>

                  {/* Salary + Job type */}
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 flex items-center gap-1 text-[.6rem] sm:text-sm bg-green-100 text-green-700 font-semibold rounded-full">
                      From {jobData.salary.text}
                      <IoIosCheckmark className="text-lg" />
                    </span>
                    <span className="text-[.6rem] sm:text-sm px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">
                      {jobData.job_types}
                    </span>
                  </div>
                </div>
              ))}
          </div>

          {/* -------- Desktop Sticky Preview (scrollable) -------- */}
          <div
            ref={previewPanelRef}
            className="hidden md:block border border-gray-200 rounded-xl bg-white shadow-sm p-5 overflow-y-auto sticky top-28 max-h-[calc(100vh-7rem)]"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Job Preview
            </h3>

            {selectedJobPreview ? (
              <>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {selectedJobPreview.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {selectedJobPreview.company} • {selectedJobPreview.location}
                </p>
                <span className="inline-block mb-3 px-3 py-1 text-sm bg-green-100 text-green-700 font-semibold rounded-full">
                  From {selectedJobPreview.salary.text}
                </span>

                <div className="overflow-y-auto pr-2 max-h-[50vh]">
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    {selectedJobPreview.description ||
                      "No detailed description available for this job."}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/job/${selectedJobPreview.id}`)}
                  type="button"
                  className="btn-primary w-full mt-4"
                >
                  View Details
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center text-gray-500">
                <div className="mb-4 text-4xl">👀</div>
                <p className="text-sm">
                  Select a job from the list to see details here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* -------- Mobile Bottom Sheet -------- */}
      {selectedJobPreview && (
        <BottomSheet
          job={selectedJobPreview}
          onClose={() => setSelectedJobPreview(null)}
        />
      )}
    </>
  );
};

export default Home;
