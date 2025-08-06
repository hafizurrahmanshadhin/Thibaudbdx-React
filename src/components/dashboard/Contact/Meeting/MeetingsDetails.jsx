import { useParams } from "react-router";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";

const meetingData = [
  {
    id: 1,
    title: "Meet With Jhon 1",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon.",
    location: "Office/ Zoom",
    reminder: "10 minutes before",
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

export default function MeetingsDetails() {
  const { meetingId, id: userId, contact_type } = useParams();

  const {
    data: meetingDetailsData,
    isLoading: meetingDetailsLoading,
    error: meetingDetailsError,
    isFetching: meetingDetailsFetching,
  } = useFetchData(
    `${
      contact_type === "prospect"
        ? `/meeting-details/${meetingId}`
        : `/client-meeting-details/${meetingId}`
    }`,
    `${
      contact_type === "prospect" ? "meeting-details" : "client-meeting-details"
    }`,
    {
      params: {
        customer_id: userId,
      },
    }
  );

  if (meetingDetailsLoading || meetingDetailsFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (meetingDetailsError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          meetingDetailsError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (!meetingDetailsData) {
    return (
      <section>
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
          <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
            No Meeting Details Found
          </span>
        </div>
      </section>
    );
  }

  const {
    date,
    time,
    description,
    location,
    reminder,
    id,
    name,
    reminder_time,
  } = meetingDetailsData;
  return (
    <section>
      <div className="container !mx-0 lg:mx-auto py-10 px-5">
        {/* Title, Date & Time */}
        <Card
          className="mb-3 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <CardHeader className="flex flex-row justify-between items-center pb-2">
            <div>
              <div className="text-sm font-semibold text-[#262525] pb-2">
                Meet With {name}
              </div>
              <div className="text-xs text-[#615EF0] pt-1">
                <span>{formatToDayMonth(date)}</span>
                <span className="mx-1">,</span>
                <span className="text-[#CF57FF]">{formatTo12Hour(time)}</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">{formatTo12Hour(time)}</div>
          </CardHeader>
        </Card>

        {/* Description */}
        <Card
          className="mb-3 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold text-[#262525]">
                Description
              </div>
              <span className="justify-end text-xs text-gray-400">
                {formatTo12Hour(time)}
              </span>
            </div>
          </CardHeader>
          <CardContent className="min-h-[100px] text-xs text-gray-400">
            {description}
          </CardContent>
        </Card>

        {/* Location */}
        <Card
          className="mb-3 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <CardHeader>
            <div className="text-sm font-semibold text-[#262525]">Location</div>
          </CardHeader>
          <CardContent>
            <a href="#" className="text-xs text-[#615EF0]" tabIndex={-1}>
              {location || "No Location"}
            </a>
          </CardContent>
        </Card>

        {/* Reminder */}
        <Card
          className="mb-8 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <CardHeader>
            <div className="text-sm font-semibold text-[#262525]">Reminder</div>
          </CardHeader>
          {reminder && (
            <CardContent>
              <span className="text-xs text-[#615EF0]">
                {reminder_time} minutes before
              </span>
            </CardContent>
          )}
        </Card>

        {/* Delete Button */}
        <div className="flex justify-center mt-16">
          <Button className="bg-[#615EF0] text-white w-60 h-11 rounded-md text-base font-medium">
            Delete
          </Button>
        </div>
      </div>
    </section>
  );
}
