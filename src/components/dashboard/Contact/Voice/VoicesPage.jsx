import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import VoiceNotes from "@/assets/svg/VoiceNotes";
import { ErrorAlert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import { Link, Outlet, useNavigate, useParams } from "react-router";

const notesData = [
  {
    id: 6,
    title: "Minima quisquam ut expedita sunt.",
    description:
      "Cumque enim eius et rem. Reiciendis est amet ex repellat. Qui ratione voluptatem fugiat rerum commodi ratione excepturi sint.",
    date: null,
    voice_file: "https://admin.winecrm.app/default/voice/voice1.mp3",
    duration: 374,
    status: "active",
    created_at: "2025-07-25T11:57:08.000000Z",
  },
  {
    id: 2,
    type: "voice_note",
    title: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description: "A voice note recorded on the 2nd of April.",
  },
  {
    id: 3,
    type: "voice_note",
    title: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description: "A voice note recorded on the 2nd of April.",
  },
  {
    id: 4,
    type: "voice_note",
    title: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description: "A voice note recorded on the 2nd of April.",
  },
  {
    id: 5,
    type: "voice_note",
    title: "Voice note name",
    date: "2nd April",
    time: "8:30pm",
    description: "A voice note recorded on the 2nd of April.",
  },
];

export function VoiceDetailsLayout() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

export function VoicePage() {
  return (
    <section>
      <div className="container !mx-0 lg:mx-auto px-5">
        <Voices />
        <CreateVoiceButton />
      </div>
    </section>
  );
}

function Voices() {
  const navigate = useNavigate();
  const { id: userId, contact_type } = useParams();

  const {
    data: voiceListData,
    isLoading: voiceListLoading,
    error: voiceListError,
    isFetching: voiceListFetching,
  } = useFetchData(
    `${contact_type === "prospect" ? "/voice-list" : "/client-voice-list"}`,
    `${contact_type === "prospect" ? "voice-list" : "client-voice-list"}`,
    {
      params: {
        customer_id: userId,
      },
    }
  );

  if (voiceListLoading || voiceListFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (voiceListError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={voiceListError?.response?.data?.message || "Unknown error"}
        center={true}
      />
    );
  }

  if (voiceListData?.voices?.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[50vh]">
        <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
        <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
          No Voice Data Found
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-5 mt-10 mb-10">
      {voiceListData?.voices?.map((item, index) => (
        <div key={item?.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <Card
            className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
            onClick={() =>
              navigate(
                `/contact/${contact_type}/${userId}/customer-details/voice/voice-details/${item?.id}`
              )
            }
          >
            <div className="flex items-center gap-5">
              <div className="bg-primary w-fit p-1.5 rounded-sm">
                <VoiceNotes className={"stroke-white"} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-medium text-shadow-card-foreground">
                  {item?.title}
                </h3>
                <p className="text-[10px] font-normal text-text-paragraph">
                  {formatToDayMonth(item?.date)}
                </p>
              </div>
            </div>
            <p className="text-[10px] font-normal text-text-paragraph">
              {item?.date ? formatTo12Hour(item?.date) : "No Time"}
            </p>
          </Card>
        </div>
      ))}
    </div>
  );
}

function CreateVoiceButton() {
  return (
    <div
      className="bg-secondary/25 p-2.5 xl:p-5 fixed bottom-5 right-5 lg:right-20 rounded-full border-2 flex items-center justify-center"
      // data-aos="zoom-in"
      // data-aos-delay="700"
    >
      <Link
        to="create-voice"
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
