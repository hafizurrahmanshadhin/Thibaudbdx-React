import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import TwoUserIcon from "@/assets/svg/TwoUserIcon";
import { ErrorAlert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import React from "react";
import { Link, Outlet, useNavigate, useParams } from "react-router";

const meetingData = [
  {
    id: 1,
    name: "Miss Sophia Ortiz DVM",
    description: "Eos nam et omnis.",
    location: null,
    date: "2025-08-07T00:00:00.000000Z",
    time: "18:09:43",
    reminder: true,
    reminder_time: 20,
  },
  {
    id: 2,
    title: "Meet With Jhon",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon.",
    location: "Office/ Zoom",
    reminder: "10 minutes before",
  },
  {
    id: 3,
    title: "Meet With Jhon",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon.",
    location: "Office/ Zoom",
    reminder: "10 minutes before",
  },
  {
    id: 4,
    title: "Meet With Jhon",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon.",
    location: "Office/ Zoom",
    reminder: "10 minutes before",
  },
  {
    id: 5,
    title: "Meet With Jhon",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon.",
    location: "Office/ Zoom",
    reminder: "10 minutes before",
  },
];

export const MeetingLayout = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};

export const MeetingPage = () => {
  return (
    <section>
      <div className="container mx-auto md:mx-0 px-5">
        <MeetingItem />
        <CreateMeetingButton />
      </div>
    </section>
  );
};

function MeetingItem() {
  const navigate = useNavigate();
  const { id, contact_type } = useParams();

  const {
    data: meetingListData,
    isLoading: meetingListLoading,
    error: meetingListError,
    isFetching: meetingListFetching,
  } = useFetchData(
    `${contact_type !== "prospect" ? "/client-meeting-list" : "/meeting-list"}`,
    `${contact_type !== "prospect" ? "client-meeting-list" : "meeting-list"}`,
    {
      params: {
        customer_id: id,
      },
    }
  );

  if (meetingListLoading || meetingListFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (meetingListError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          meetingListError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (meetingListData?.meetings?.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[50vh]">
        <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
        <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
          No Meeting Data Found
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-5 mt-10 mb-10">
      {meetingListData?.meetings?.map((item, index) => (
        <div key={item?.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <Card
            className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
            onClick={() =>
              navigate(
                `/contact/${contact_type}/${id}/customer-details/meeting/meetings-details/${item?.id}`
              )
            }
          >
            <div className="flex items-center gap-5">
              <div className="bg-primary w-fit p-1.5 rounded-sm">
                <TwoUserIcon />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-medium text-shadow-card-foreground">
                  {item?.name}
                </h3>
                <p className="text-[10px] font-normal text-text-paragraph">
                  {formatToDayMonth(item?.date)}
                </p>
              </div>
            </div>
            <p className="text-[10px] font-normal text-text-paragraph">
              {formatTo12Hour(item?.time)}
            </p>
          </Card>
        </div>
      ))}
    </div>
  );
}

function CreateMeetingButton() {
  return (
    <div
      className="bg-secondary/25 p-2.5 xl:p-5 fixed bottom-5 right-5 lg:right-20 rounded-full border-2 flex items-center justify-center"
      // data-aos="zoom-in"
      // data-aos-delay="700"
    >
      <Link
        to="create-meeting"
        className="bg-primary p-2.5 xl:p-5 rounded-full inline-block"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          // width="36"
          // height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="w-[15px] xl:w-[32px] h-[15px] xl:h-[30px]"
        >
          <path
            d="M7.60568 18.0002H28.3936"
            stroke="white"
            strokeWidth="2.54545"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 28.3941V7.6062"
            stroke="white"
            strokeWidth="2.54545"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </div>
  );
}
