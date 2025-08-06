import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import React from "react";
import { useParams } from "react-router";

export default function VoiceDetailsForUser() {
  const { voiceId } = useParams();

  const {
    data: userVoiceDetails,
    isLoading: userVoiceDetailsLoading,
    error: userVoiceDetailsError,
    isFetching: userVoiceDetailsFetching,
  } = useFetchData(`/user-voice/note-details/${voiceId}`, "user-voice-details");

  if (userVoiceDetailsLoading || userVoiceDetailsFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (userVoiceDetailsError) {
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

  if (!userVoiceDetails) {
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
  } = userVoiceDetails;

  return (
    <section data-aos="fade-up" data-aos-delay="400">
      <div className="container !mx-0 lg:mx-auto py-10 px-5">
        {/* Description */}
        <Card className="mb-3 border-none gap-0">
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
