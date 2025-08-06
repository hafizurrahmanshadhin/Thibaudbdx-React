import DocsIcon from "@/assets/svg/DocsIcon";
import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import TaskIcon2 from "@/assets/svg/TaskIcon2";
import TwoUserIcon from "@/assets/svg/TwoUserIcon";
import VoiceNotes from "@/assets/svg/VoiceNotes";
import { ErrorAlert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import images from "@/constants/images";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import React from "react";
import { Link, useNavigate, useParams } from "react-router";

const ActivityPage = () => {
  return (
    <section>
      <div className="container">
        <ActivityItem />
      </div>
    </section>
  );
};

export default ActivityPage;

function ActivityItem() {
  const navigate = useNavigate();
  const { id: customerId, contact_type: contactType } = useParams();
  const iconMap = {
    meeting: <TwoUserIcon />,
    task: <TaskIcon2 />,
    tasting: <DocsIcon />,
    voice: <VoiceNotes className={"stroke-white w-[15px] h-[18px]"} />,
  };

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
  } = useFetchData(
    `/${
      contactType !== "prospect" ? "client-activity-list" : "activity-list"
    }?customer_id=${customerId}`,
    `${contactType !== "prospect" ? "client-activity-list" : "activity-list"}`
  );

  if (activityLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (activityError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={activityError?.response?.data?.message || "Unknown error"}
        center={true}
      />
    );
  }

  if (activityData?.length === 0) {
    return <NoDataPage />;
  }

  return (
    <div className="space-y-5 mt-20">
      {activityData?.map((item, index) => (
        <div key={item?.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <Link
            to={`/contact/${contactType}/${customerId}/customer-details/${
              link[item?.type]
            }/${item?.id}`}
          >
            <Card
              className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
              // onClick={() =>
              //   navigate(`/contact/${id}/customer-details/meeting`)
              // }
            >
              <div className="flex items-center gap-5">
                <div className="bg-primary w-fit p-1.5 rounded-sm">
                  {iconMap[item?.type]}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-md font-medium text-shadow-card-foreground">
                    {item?.name || item?.title}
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
          </Link>
        </div>
      ))}
    </div>
  );
}

function NoDataPage() {
  return (
    <div className="h-[70vh] flex flex-col items-center justify-center">
      <img src={images.empty_folder} alt="Empty Folder" />
      <div className="text-center mt-4">
        <p className="text-sm font-poppins text-text-paragraph-400">
          No Activity Yet
        </p>
        <p className="text-sm font-poppins text-text-paragraph-400 mt-3">
          Activities will start appearing here once you initiate any actions{" "}
          <br />
          with your contact
        </p>
      </div>
    </div>
  );
}
