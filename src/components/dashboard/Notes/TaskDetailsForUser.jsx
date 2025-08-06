import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import React from "react";
import { useParams } from "react-router";

export default function TaskDetailsForUser() {
  const { notesId } = useParams();

  const {
    data: userTaskDetails,
    isLoading: userTaskDetailsLoading,
    error: userTaskDetailsError,
    isFetching: userTaskDetailsFetching,
  } = useFetchData(`/user-notes-details/${notesId}`, "user-notes-details");

  if (userTaskDetailsLoading || userTaskDetailsFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (userTaskDetailsError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          userTaskDetailsError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (!userTaskDetails) {
    return (
      <section>
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
          <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
            Your Task Details Not Found
          </span>
        </div>
      </section>
    );
  }
  console.log("userTaskDetails", userTaskDetails);

  const { id, date, time, description, name } = userTaskDetails;
  return (
    <section data-aos="fade-up" data-aos-delay="500">
      <div className="container !mx-0 lg:mx-auto py-10 px-5">
        <Card className="mb-3 border-none gap-0">
          <CardHeader>
            <div className="text-sm font-semibold text-[#262525]">
              {name || "N/A"}
            </div>
          </CardHeader>
          <CardContent>
            <a href="#" className="text-xs text-[#615EF0]" tabIndex={-1}>
              {(date && formatToDayMonth(date)) || "N/A"}
            </a>
          </CardContent>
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
                {formatTo12Hour(time) || "N/A"}
              </span>
            </div>
          </CardHeader>
          <CardContent className="min-h-[100px] text-xs text-gray-400">
            {description}
          </CardContent>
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
