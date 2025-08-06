import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Noimg from "@/assets/svg/noimg";
import { useLocation, useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { useFetchData } from "@/hooks/api/contact.hook";
import SwirlingEffectSpinner from "@/assets/svg/SwirlingEffectSpinner";
import { ErrorAlert } from "@/components/ui/alert";
import PaginationNumberless from "@/components/ui/pagination";
import { useState } from "react";

const ClientList = ({ setUserLocation, searchQuery, selectedType }) => {
  const [page, setPage] = useState(1);

  const {
    data: customerList,
    isLoading: customerListLoading,
    error: customerListError,
  } = useFetchData("/client-customer-list", "client-customer-list", {
    params: {
      page: page,
      search: searchQuery,
      per_page: 10,
    },
  });

  const navigate = useNavigate();
  const location = useLocation();

  console.log("customerList", { customerListError });

  return (
    <div>
      {customerListLoading ? (
        <>
          <div className="flex justify-center items-center h-[50vh]">
            <SwirlingEffectSpinner />
          </div>
        </>
      ) : (
        <>
          {customerListError ? (
            <>
              {" "}
              <ErrorAlert
                title="Something Went Wrong"
                description="Please try again later or contact support."
                center={true}
              />
            </>
          ) : (
            <>
              {customerList?.customers?.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[50%]">
                  <Noimg />
                  <p className="text-gray-500 mt-4 max-w-[14rem] mx-auto text-center">
                    You don’t have any prospect. Add prospect!
                  </p>
                </div>
              ) : (
                <div data-aos="fade-up" className="flex-1 overflow-auto">
                  <div className="lg:min-w-[900px] hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className={"h-auto py-5 text-gray-400"}>
                            Owner Name
                          </TableHead>
                          <TableHead
                            className={
                              "h-auto py-5 text-gray-400 hidden lg:block"
                            }
                          >
                            Company
                          </TableHead>
                          <TableHead className={"h-auto py-5 text-gray-400"}>
                            Address
                          </TableHead>
                          <TableHead className={"h-auto py-5 text-gray-400"}>
                            Phone
                          </TableHead>
                          <TableHead className={"h-auto py-5 text-gray-400"}>
                            Email
                          </TableHead>
                          <TableHead
                            className={
                              "h-auto py-5 text-gray-400 hidden lg:block"
                            }
                          >
                            Contact Type
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customerList?.customers.map((item, index) => (
                          <TableRow
                            key={index}
                            className="hover:bg-gray-100 select-none last:!border-b"
                          >
                            <TableCell
                              onClick={() =>
                                navigate(
                                  `/contact/customer/${item.id}/customer-details?contact_type=${selectedType}`,
                                  {
                                    state: {
                                      from: location.pathname,
                                      isNew: true,
                                      user_name: item.owner_name,
                                      selectedType: selectedType,
                                    },
                                  }
                                )
                              }
                              className={
                                "h-auto py-6 cursor-pointer hover:underline"
                              }
                            >
                              <div className="flex flex-col">
                                {item.owner_name}
                                <span className="text-xs text-muted-foreground block lg:hidden">
                                  {item.company_name}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              className={
                                "h-auto py-6 hidden lg:block capitalize"
                              }
                            >
                              {item.company_name}
                            </TableCell>
                            <TableCell
                              onClick={() => setUserLocation(item.address)}
                              className={
                                "h-auto py-6 cursor-pointer hover:underline"
                              }
                            >
                              {item.address}
                            </TableCell>
                            <TableCell className={"h-auto py-6"}>
                              {item.phone}
                            </TableCell>
                            <TableCell className={"h-auto py-6"}>
                              {item.email}
                            </TableCell>
                            <TableCell
                              className={
                                "h-auto py-6 hidden lg:block capitalize"
                              }
                            >
                              {item.contact_type}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <PaginationNumberless
                      totalPages={customerList?.pagination?.last_page}
                      currentPageNumber={customerList?.pagination?.current_page}
                      onPageChange={(newPage) => setPage(newPage)}
                    />
                  </div>
                  <CardForMobileDevice
                    customerList={customerList}
                    selectedType={selectedType}
                  />
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ClientList;

function CardForMobileDevice({ customerList, selectedType }) {
  const navigate = useNavigate();
  return (
    <div className="md:hidden block space-y-4">
      {customerList?.customers?.map((item, index) => (
        <div key={index}>
          <Card
            onClick={() =>
              navigate(
                `/contact/${item.id}/customer-details/?contact_type=${selectedType}`,
                {
                  state: { from: location.pathname, isNew: true },
                }
              )
            }
            className="flex flex-col gap-4 cursor-pointer hover:bg-gray-100 select-none last:!border-b p-4 shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <p className="text-base font-semibold">{item.owner_name}</p>
                  <p className="text-xs text-muted-foreground font-semibold">
                    {item.company_name}
                  </p>
                </div>
              </div>
              <div>
                <ArrowRight />
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
