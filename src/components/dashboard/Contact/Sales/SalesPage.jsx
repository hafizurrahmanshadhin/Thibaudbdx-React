import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import images from "@/constants/images";
import { useFetchData } from "@/hooks/api/contact.hook";
import { cn } from "@/lib/utils";
import { formatToDayMonth } from "@/utils/timeformat";
import React from "react";
import { useParams } from "react-router";

const SalesPage = () => {
  return (
    <section>
      <div className="container relative">
        <SalesItem />
      </div>
    </section>
  );
};

export default SalesPage;

function SalesItem() {
  const { id: customerId, contact_type: contactType } = useParams();

  const {
    data: salesData,
    isLoading: salesLoading,
    error: salesError,
    isFetching: salesFetching,
  } = useFetchData(
    `${
      contactType === "prospect" ? "prospect-sales-list" : "client-sales-list"
    }`,
    `${
      contactType === "prospect" ? "prospect-sales-list" : "client-sales-list"
    }`,
    {
      params: {
        customer_id: customerId,
      },
    }
  );

  if (salesLoading || salesFetching) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <SwirlingEffectSpinner />
      </div>
    );
  }

  if (salesError) {
    return (
      <ErrorAlert
        title="Something went wrong"
        description={salesError?.response?.data?.message || "Unknown error"}
        center={true}
      />
    );
  }

  if (salesData?.sales?.length === 0) {
    return <NoDataPage />;
  }

  return (
    <div className="flex flex-col gap-4 mt-20">
      {salesData?.sales?.map((item, index) => (
        <div
          key={item.id}
          className="flex items-center justify-between bg-[#f5f3f3] rounded-lg px-6 py-4"
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          <div className="flex items-center gap-8">
            <span className="text-lg font-semibold text-[#232323] w-12">
              0{item.id}
            </span>
            <span className="text-base text-[#232323]">
              {formatToDayMonth(item.date)}
            </span>
            <span className="text-base font-semibold text-[#232323]">
              $
              {/* {item.amount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })} */}
              {item.price}
            </span>
          </div>
          <span
            className={cn(
              "bg-green-50 text-green-600 text-sm px-4 py-1 rounded-md font-medium",
              item.status === "completed"
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-600"
            )}
          >
            {item.status === "completed" ? "Completed" : "Pending"}
          </span>
        </div>
      ))}
    </div>
  );
}

function NoDataPage() {
  return (
    <div className="h-[70vh] flex flex-col items-center justify-center">
      <img src={images.empty_folder_2} alt="Empty Folder" />
      <div className="text-center mt-12">
        <p className="text-sm font-poppins text-text-paragraph-400">
          No sales report yet. Add sales report to <br /> tap the button below.
        </p>
      </div>
    </div>
  );
}
