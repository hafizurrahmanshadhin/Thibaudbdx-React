import DocsIcon from "@/assets/svg/DocsIcon";
import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import TwoUserIcon from "@/assets/svg/TwoUserIcon";
import VoiceNotes from "@/assets/svg/VoiceNotes";
import { ErrorAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import images from "@/constants/images";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import { useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router";

// Note Page Layout
export function NotesPageLayout() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

// Note Page
export function NotesPage() {
  return (
    <section>
      <div className="container mx-auto mb-20 px-5 md:px-0">
        <NotesItem />
        <CreateButton />
      </div>
    </section>
  );
}

function NotesItem() {
  const navigate = useNavigate();

  const {
    data: userNotesList,
    isLoading: userNotesListLoading,
    error: userNotesListError,
    isFetching: userNotesListFetching,
  } = useFetchData("/user-notes-list", "user-notes-list");

  if (userNotesListLoading || userNotesListFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (userNotesListError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          userNotesListError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  return (
    <div className="space-y-10 mt-10">
      <div>
        <div
          data-aos="fade-up"
          data-aos-delay={userNotesList?.Notes?.length * 100}
        >
          <h1 className="text-2xl font-semibold">Notes</h1>
        </div>
        {userNotesList?.Notes?.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-[40vh]">
            <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
            <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
              No Notes List Found
            </span>
          </div>
        ) : (
          <div className="space-y-5 mt-5">
            {userNotesList?.Notes?.map((item, index) => (
              <div
                key={item?.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Card
                  className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
                  onClick={() => navigate(`/notes/notes-details/${item?.id}`)}
                >
                  <div className="flex items-center gap-5">
                    <div className="bg-primary w-fit p-1.5 rounded-sm">
                      <DocsIcon />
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
        )}
      </div>
      <div>
        <div
          data-aos="fade-up"
          data-aos-delay={userNotesList?.voices?.length * 100}
        >
          <h1 className="text-2xl font-semibold">Voice</h1>
        </div>
        {userNotesList?.voices?.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-[40vh]">
            <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
            <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
              No Voice List Found
            </span>
          </div>
        ) : (
          <div className="space-y-5 mt-5">
            {userNotesList?.voices?.map((item, index) => (
              <div
                key={item?.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Card
                  className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
                  onClick={() => navigate(`/notes/voice-details/${item?.id}`)}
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
                    {formatTo12Hour(item?.created_at)}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Create Button
function CreateButton() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="fixed lg:absolute bottom-5 lg:bottom-20 right-5 lg:right-20">
      <div className="absolute bottom-20 lg:bottom-32 right-0 lg:right-24">
        {isDropdownOpen && <DropdownButton />}
      </div>
      <div
        className="bg-secondary absolute bottom-0 right-0 rounded-full border-2 flex items-center justify-center transition-all duration-500 p-2.5 lg:p-4 w-fit"
        // data-aos="zoom-in"
        // data-aos-delay="700"
      >
        <button
          className={`bg-primary p-2.5 lg:p-5 rounded-full inline-block transition-transform duration-300 ${
            isDropdownOpen ? "rotate-45 scale-95" : ""
          }`}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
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
        </button>
      </div>
    </div>
  );
}

function DropdownButton() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div className="space-y-5">
      <div
        className="flex items-center gap-2 group"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div
          onClick={() =>
            navigate(`add-text-note`, {
              state: location.pathname,
              replace: true,
            })
          }
          className="border group-hover:border-transparent group-hover:bg-primary rounded-full p-2 transition-colors duration-500 cursor-pointer bg-white"
        >
          <DocsIcon className="w-7 h-7 stroke-gray-700 group-hover:stroke-white transition-colors duration-500" />
        </div>
        <Button
          onClick={() =>
            navigate(`add-text-note`, {
              state: location.pathname,
              replace: true,
            })
          }
          className="rounded-full !py-3 h-auto w-[254px] m-0 bg-white border text-text-paragraph group-hover:text-white group-hover:bg-primary transition-colors duration-500 cursor-pointer"
        >
          Add Text Note
        </Button>
      </div>
      <div
        className="flex items-center gap-2 group"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div
          onClick={() =>
            navigate(`add-voice-note`, {
              state: location.pathname,
              replace: true,
            })
          }
          className="border group-hover:border-transparent group-hover:bg-primary rounded-full p-2 transition-colors duration-500 cursor-pointer bg-white"
        >
          <VoiceNotes className="w-7 h-7 stroke-gray-700 group-hover:stroke-white transition-colors duration-500" />
        </div>
        <Button
          onClick={() =>
            navigate(`add-voice-note`, {
              state: location.pathname,
              replace: true,
            })
          }
          className="rounded-full !py-3 h-auto w-[254px] m-0 bg-white border text-text-paragraph group-hover:text-white group-hover:bg-primary transition-colors duration-500 cursor-pointer"
        >
          Add Voice Note
        </Button>
      </div>
    </div>
  );
}
