import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import React from "react";
import { useParams } from "react-router";

const notesData = [
  {
    id: 1,
    type: "voice_note",
    name: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon.",
  },
  {
    id: 2,
    type: "voice_note",
    name: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon.",
  },
  {
    id: 3,
    type: "voice_note",
    name: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon.",
  },
  {
    id: 4,
    type: "voice_note",
    name: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon.",
  },
  {
    id: 5,
    type: "voice_note",
    name: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description:
      "Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon. Discuss the upcoming project plans and deliverables with Jhon.",
  },
];
export default function VoiceDetails() {
  const { notesId, id: userId, contact_type } = useParams();

  const {
    data: voiceDetailsData,
    isLoading: voiceDetailsLoading,
    error: voiceDetailsError,
    isFetching: voiceDetailsFetching,
  } = useFetchData(
    `${
      contact_type === "prospect"
        ? `/voice-details/${notesId}`
        : `/client-voice-details/${notesId}`
    }`,
    `${contact_type === "prospect" ? "voice-details" : "client-voice-details"}`,
    {
      params: {
        customer_id: userId,
      },
    }
  );

  console.log("voiceDetailsData", voiceDetailsData);

  if (voiceDetailsLoading || voiceDetailsFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (voiceDetailsError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          voiceDetailsError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (!voiceDetailsData) {
    return (
      <section>
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
          <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
            No Voice Details Found
          </span>
        </div>
      </section>
    );
  }
  const {
    created_at,
    date,
    description,
    duration,
    id,
    status,
    title,
    voice_file,
  } = voiceDetailsData;

  return (
    <section>
      <div className="container !mx-0 lg:mx-auto py-10 px-5">
        {/* Description */}
        <Card
          className="mb-3 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold text-[#262525]">
                {title || "N/A"}
              </div>
            </div>
          </CardHeader>
          <CardContent className="min-h-[100px] text-xs text-gray-400 pb-20">
            {description || "N/A"}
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
