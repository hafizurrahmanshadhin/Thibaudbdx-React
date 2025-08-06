import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import { useParams } from "react-router";

export default function TastingDetails() {
  const { tastingId, id: userId, contact_type } = useParams();

  const {
    data: tastingDetails,
    isLoading: tastingDetailsLoading,
    error: tastingDetailsError,
    isFetching: tastingDetailsFetching,
  } = useFetchData(
    `${
      contact_type === "prospect"
        ? `/tasting-details/${tastingId}`
        : `/client-tasting-details/${tastingId}`
    }`,
    `${
      contact_type === "prospect" ? "tasting-details" : "client-tasting-details"
    }`,
    {
      params: {
        customer_id: userId,
      },
    }
  );

  if (tastingDetailsLoading || tastingDetailsFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (tastingDetailsError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          tastingDetailsError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (!tastingDetails) {
    return (
      <section>
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
          <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
            No Task Details Found
          </span>
        </div>
      </section>
    );
  }

  const { tasting } = tastingDetails;

  const { created_at, date, description, id, name, status, time, type } =
    tasting;

  return (
    <section data-aos="fade-up" data-aos-delay="400">
      <div className="container !mx-0 lg:mx-auto py-10 px-5">
        <Card className="mb-3 border-none gap-0">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold text-[#262525]">
                Tasting Name
              </div>
            </div>
          </CardHeader>
          <CardContent className="text-xs text-gray-400">{name}</CardContent>
        </Card>
        <Card
          className="mb-3 border-none gap-0"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold text-[#262525]">
                Note Details
              </div>
            </div>
          </CardHeader>
          <CardContent className="min-h-[100px] text-xs text-gray-400 pb-20">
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
