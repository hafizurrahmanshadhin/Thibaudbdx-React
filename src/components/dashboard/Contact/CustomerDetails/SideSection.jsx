import DemoImage from "@/assets/svg/DemoImage";
import DocsIcon from "@/assets/svg/DocsIcon";
import PdfIcon from "@/assets/svg/PdfIcon";
import TaskIcon2 from "@/assets/svg/TaskIcon2";
import TwoUserIcon from "@/assets/svg/TwoUserIcon";
import VoiceNotes from "@/assets/svg/VoiceNotes";
import { ErrorAlert } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetchData } from "@/hooks/api/contact.hook";
import { transformFileData } from "@/utils/fileHelpers";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import React from "react";
import { Link, useLocation, useParams } from "react-router";

const SideSection = () => {
  return (
    <div className="space-y-8 w-full">
      <Activity />
      <Docs />
    </div>
  );
};

export default SideSection;

function Activity() {
  const { id: customerId, contact_type: contactType } = useParams();
  const location = useLocation();

  const link = {
    meeting: "meeting/meetings-details",
    task: "task/task-details",
    tasting: "tasting/tasting-details",
    voice: "voice/voice-details",
  };

  const {
    data: activityData,
    isLoading: activityLoading,
    error: activityError,
    isFetching: activityFetching,
  } = useFetchData(
    `/${contactType !== "prospect" ? "client-activity-list" : "activity-list"}`,
    `${contactType !== "prospect" ? "client-activity-list" : "activity-list"}`,
    {
      params: {
        customer_id: customerId,
      },
    }
  );

  return (
    <div
      className="bg-[#BFC6FF] rounded-2xl pb-12 px-6 pt-6 flex flex-col items-center"
      style={{ fontFamily: "var(--poppins-font)" }}
      data-aos="fade-left"
      data-aos-delay="400"
    >
      <h2 className="text-[2.5rem] font-bold text-[#08018B] mb-6 mt-2 text-center leading-none">
        Activity
      </h2>
      <div className="bg-white rounded-xl shadow-md px-4 py-5 w-full">
        <div className="flex justify-between items-center mb-4 px-1">
          <span className="text-[#848585] text-base font-semibold">List</span>
          <Link
            to={`${customerId}/activity`}
            className="text-[#848585] text-base font-semibold hover:underline focus:outline-none"
          >
            See All
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {activityLoading ||
            (activityFetching && (
              <div className="flex justify-center items-center flex-col gap-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} className="h-[50px] w-full rounded-lg" />
                ))}
              </div>
            ))}
          {activityError && (
            <ErrorAlert
              title="Something went wrong"
              description={
                activityError?.response?.data?.message || "Unknown error"
              }
              center={false}
              className="!w-full h-[20vh] flex justify-center items-center px-5"
              alertClassName="!w-full"
            />
          )}
          {activityData?.length === 0 && (
            <div className="flex flex-col justify-center items-center h-[30vh]">
              <span className="text-3xl">({">"}_&lt;)</span>
              <span className="mt-5 text-xl font-semibold">
                No Activity Data Found
              </span>
            </div>
          )}
          {!activityLoading &&
            !activityFetching &&
            !activityError &&
            activityData?.slice(0, 4)?.map((activity) => (
              <Link
                to={`${customerId}/customer-details/${link[activity.type]}/${
                  activity.id
                }`}
                key={activity.id}
                className="flex items-center bg-[#F4F5FF] rounded-lg px-3 py-3 transition-transform duration-300 hover:scale-105"
                state={{ from: location.pathname, isNew: true }}
              >
                <div className="bg-[#5F57FF] rounded-md p-2 flex items-center justify-center mr-3">
                  {activity?.type === "meeting" && (
                    <TwoUserIcon className="text-white w-6 h-6" />
                  )}
                  {activity?.type === "tasting" && (
                    <DocsIcon className="text-white stroke-white w-4 h-4" />
                  )}
                  {activity?.type === "task" && (
                    <TaskIcon2 className="text-white stroke-white w-4 h-4" />
                  )}
                  {activity?.type === "voice" && (
                    <VoiceNotes className="text-white stroke-white w-4 h-4" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-[#232360] text-base font-semibold leading-tight">
                    {activity.name}
                  </div>
                  <div className="text-[#848585] text-xs mt-1">
                    {formatToDayMonth(activity.date)}
                  </div>
                </div>
                <div className="text-[#B1B1B1] text-sm font-medium ml-2">
                  {formatTo12Hour(activity.time)}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
function Docs() {
  const { id: customerId, contact_type: contactType } = useParams();

  const {
    data: documentsData,
    isLoading: documentsLoading,
    error: documentsError,
    isFetching: documentsFetching,
  } = useFetchData(
    `/document-list`,
    `${contactType !== "prospect" ? "document-list-client" : "document-list"}`,
    {
      params: {
        customer_id: customerId,
        per_page: 4,
      },
    }
  );
  return (
    <div
      className="bg-[#CCB3FE] rounded-2xl pb-12 px-6 pt-6 flex flex-col items-center"
      style={{ fontFamily: "var(--poppins-font)" }}
      data-aos="fade-left"
      data-aos-delay="600"
    >
      <h2 className="text-[2.5rem] font-bold text-[#08018B] mb-6 mt-2 text-center leading-none">
        Docs
      </h2>
      <div className="bg-white rounded-xl shadow-md px-4 py-5 w-full">
        <div className="flex justify-between items-center mb-4 px-1">
          <span className="text-[#848585] text-base font-semibold">List</span>
          <Link
            to={`${customerId}/docs`}
            className="text-[#848585] text-base font-semibold hover:underline focus:outline-none"
          >
            See All
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {documentsLoading ||
            (documentsFetching && (
              <div className="flex justify-center items-center flex-col gap-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} className="h-[60px] w-full rounded-lg" />
                ))}
              </div>
            ))}
          {documentsError && (
            <ErrorAlert
              title="Something went wrong"
              description={
                documentsError?.response?.data?.message || "Unknown error"
              }
              center={false}
              className="!w-full h-[20vh] flex justify-center items-center px-5"
              alertClassName="!w-full"
            />
          )}
          {documentsData?.documents?.length === 0 && (
            <div className="flex flex-col justify-center items-center h-[30vh]">
              <span className="text-3xl">({">"}_&lt;)</span>
              <span className="mt-5 text-xl font-semibold">
                No Document Found
              </span>
            </div>
          )}
          {!documentsFetching &&
            !documentsError &&
            !documentsLoading &&
            transformFileData(documentsData?.documents)?.map((activity) => (
              <Link
                to={`${customerId}/docs`}
                key={activity.id}
                className="flex items-center bg-[#E8E9FF] rounded-lg px-3 py-3 transition-transform duration-300 hover:scale-105"
              >
                <div className="rounded-md flex items-center justify-center mr-3">
                  {activity?.fileType === "image" && (
                    <DemoImage className="text-white w-9 h-9" />
                  )}
                  {activity?.fileType === "document" && (
                    <PdfIcon className="text-white w-9 h-9" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-[#232360] text-base font-semibold leading-tight">
                    {activity.fileName}
                  </div>
                  <div className="text-[#848585] text-xs mt-1">
                    {activity.fileSize}
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
