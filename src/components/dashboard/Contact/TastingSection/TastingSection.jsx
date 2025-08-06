import DocsIcon from "@/assets/svg/DocsIcon";
import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { useFetchData } from "@/hooks/api/contact.hook";
import { formatTo12Hour, formatToDayMonth } from "@/utils/timeformat";
import { Link, Outlet, useNavigate, useParams } from "react-router";

const testingData = [
  {
    id: 6,
    name: "Tasting 6",
    date: "2025-08-03T00:00:00.000000Z",
    time: "22:11:00",
    description: "Sed reiciendis architecto eligendi tenetur.",
    type: "in_progress",
    status: "active",
    created_at: "2025-07-25T11:57:08.000000Z",
  },
  {
    id: 2,
    type: "tasting",
    name: "Tasting name",
    date: "2nd April",
    time: "8:30pm",
    productList: ["Product Name 3"],
    noteDetails: "Additional observations from the tasting session.",
  },
  {
    id: 3,
    type: "tasting",
    name: "Tasting name",
    date: "2nd April",
    time: "8:30pm",
    productList: ["Product Name 4", "Product Name 5", "Product Name 6"],
    noteDetails: "Specific feedback on the listed products.",
  },
  {
    id: 4,
    type: "tasting",
    name: "Tasting name",
    date: "2nd April",
    time: "8:30pm",
    productList: ["Product Name 7"],
    noteDetails: "A brief summary of the tasting experience.",
  },
  {
    id: 5,
    type: "tasting",
    name: "Tasting name",
    date: "2nd April",
    time: "8:30pm",
    productList: ["Product Name 8", "Product Name 9"],
    noteDetails: "Further details or comments on the products tasted.",
  },
];

export function TastingSectionLayout() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

export function TastingSection() {
  return (
    <section>
      <div className="container !mx-0 lg:mx-auto px-5">
        <TastingItem />
        <CreateTastingButton />
      </div>
    </section>
  );
}

function TastingItem() {
  const navigate = useNavigate();
  const { id: userId, contact_type } = useParams();

  const {
    data: tastingListData,
    isLoading: tastingListLoading,
    error: tastingListError,
    isFetching: tastingListFetching,
  } = useFetchData(
    `${contact_type === "prospect" ? "/tasting-list" : "/client-tasting-list"}`,
    `${contact_type === "prospect" ? "tasting-list" : "client-tasting-list"}`,
    {
      params: {
        customer_id: userId,
      },
    }
  );

  if (tastingListLoading || tastingListFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (tastingListError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={
          tastingListError?.response?.data?.message || "Unknown error"
        }
        center={true}
      />
    );
  }

  if (tastingListData?.Tasting?.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[50vh]">
        <span className="text-3xl lg:text-6xl">({">"}_&lt;)</span>
        <span className="mt-5 lg:mt-10 text-xl lg:text-2xl font-semibold">
          No Tasting Data Found
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-5 mt-10 mb-10">
      {tastingListData?.Tasting?.map((item, index) => (
        <div key={item?.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <Card
            className="px-3 py-2.5 rounded-xl flex-row justify-between items-center border-transparent cursor-pointer transition-all duration-300 hover:scale-[101%]"
            onClick={() =>
              navigate(
                `/contact/${contact_type}/${userId}/customer-details/tasting/tasting-details/${item?.id}`
              )
            }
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
  );
}

function CreateTastingButton() {
  return (
    <div
      className="bg-secondary/25 p-2.5 xl:p-5 fixed bottom-5 right-5 lg:right-20 rounded-full border-2 flex items-center justify-center"
      // data-aos="zoom-in"
      // data-aos-delay="700"
    >
      <Link
        to="create-tasting"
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
