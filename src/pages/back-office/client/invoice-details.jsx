import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { backOfficeAdminLink } from "@/assets/constants";
import Breadcrumb from "@/components/common/breadcrumb";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  SendAsPDFDialog,
  PayNowDialog,
} from "@/components/dialog/backoffice/quick-signup/quick-signup-dialog";
import { logo } from "@/assets";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

function InvoiceDetails() {
  const [isSendAsPDFOpen, setIsSendAsPDFOpen] = useState(false);
  const [isPayNowOpen, setIsPayNowOpen] = useState(false);

  const handleClosePayNow = () => {
    setIsPayNowOpen(false);
  };

  const handleCloseSendAsPDF = () => {
    setIsSendAsPDFOpen(false);
  };
  return (
    <MainLayout sidebar={backOfficeAdminLink}>
      <div className="container">
        <div className="flex justify-between items-center">
          <Breadcrumb
            pageName={{ title: "Single Client Details", icon: true }}
            paths={[
              { name: "Backoffice", path: "/back-office" },
              { name: "Client", path: "/back-office/client" },
              {
                name: "Single Client Details",
                path: "/back-office/client/single-client-details",
              },
              {
                name: "Invoice",
                path: "/back-office/client/invoice-details",
              },
            ]}
          />
        </div>
        <div>
          <Card className="mt-3">
            <div className="max-w-5xl mx-auto py-6 px-10 bg-white dark:bg-card border">
              {/* Header */}
              <div className="flex justify-between items-start border-b pb-4 mb-4">
                <div className="">
                  <img className="w-40" src={logo} alt="logo" />
                </div>
                <div>
                  <span className="text-sm leading-5">
                    <p className="text-base font-medium">
                      Anaanah Epos Solution
                    </p>
                    48 - 50 St Augustines Street
                    <br />
                    Norwich
                    <br />
                    NR3 3AD
                    <br />
                    Tel: 0330 3904240
                    <br />
                    Email: amaanahsoft@gmail.com
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-semibold">Invoice #: MS00001052025</p>
                  <p className="font-semibold">Date : 10/06/2025</p>
                  <h2 className="text-xl font-bold text-cyellow italic mt-2">
                    INVOICE
                  </h2>
                </div>
              </div>

              {/* Address Section */}
              <div className="grid grid-cols-2 gap-4 mb-4 border-b pb-4">
                <div>
                  <h3 className="bg-cyellow font-medium text-sm px-2 py-1">
                    BILLING ADDRESS
                  </h3>
                  <div className="text-sm mt-3 ml-2">
                    <p>Name</p>
                    <p>Company</p>
                    <p>101 Address Street</p>
                    <p>Town</p>
                    <p>Postcode</p>
                    <p>Phone</p>
                  </div>
                </div>
                <div>
                  <h3 className="bg-cyellow font-medium text-sm px-2 py-1">
                    DELIVERY ADDRESS
                  </h3>
                  <div className="text-sm mt-3 ml-2">
                    <p>Name</p>
                    <p>Company</p>
                    <p>101 Address Street</p>
                    <p>Town</p>
                    <p>Postcode</p>
                    <p>Phone</p>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="grid grid-cols-2 gap-4 border border-b border-t border-x-0 py-3 mb-4 pl-3">
                <div>
                  <Label className="text-xs">PAYMENT INFORMATION</Label>
                  <p className="mt-1 text-sm">XXXXXXXXXX</p>
                </div>
                <div>
                  <Label className="text-xs">DELIVERY METHOD</Label>
                  <p className="mt-1 text-sm">Email</p>
                </div>
              </div>

              {/* Table */}
              <div className="mb-4">
                <div className="grid grid-cols-6 font-semibold text-white bg-cyellow text-sm">
                  <div className="p-2">DESCRIPTION</div>
                  <div className="p-2 text-center">QTY/HRS</div>
                  <div className="p-2 text-center">PRICE/RATE</div>
                  <div className="p-2 text-center">DISCOUNT</div>
                  <div className="p-2 text-center">VAT %</div>
                  <div className="p-2 text-right">SUBTOTAL</div>
                </div>

                {[...Array(6)].map((_, i) => (
                  <div className="grid grid-cols-6 border-b text-sm" key={i}>
                    <div className="p-2">Description</div>
                    <div className="p-2 text-center">1</div>
                    <div className="p-2 text-center">£500.00</div>
                    <div className="p-2 text-center">N/A</div>
                    <div className="p-2 text-center">20%</div>
                    <div className="p-2 text-right text-cyellow">£000.00</div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="flex justify-between mt-4 border-b pb-4">
                <div className="flex-1 w-full">
                  <div className="text-sm flex gap-5">
                    <div className="rounded ">
                      <p className="font-medium text-sm">OUR ACCOUNT DETAILS</p>
                      <p>Name: Amaanah</p>
                      <p>A/C: 24562771</p>
                      <p>S/C: 40-35-09</p>
                    </div>
                    <p className="text-xs">
                      VAT Rate
                      <br />
                      Standard 20%
                    </p>
                  </div>
                </div>
                <div className="text-sm w-52 flex justify-end flex-col">
                  <div className="flex justify-between">
                    <span>NET AMOUNT</span>
                    <span>£000.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT AMOUNT</span>
                    <span>000.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DELIVERY</span>
                    <span>£000.00</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center h-10 bg-cyellow px-2">
                <h2 className="font-medium">DUE DATE 00/00/0000</h2>
                <div className="flex gap-10">
                  <h2 className="font-medium">TOTAL</h2>
                  <p>£000.00</p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <textarea
                  placeholder="Additional Comments:"
                  className="border rounded p-2 text-sm h-24"
                />
                <textarea
                  placeholder="Terms and Conditions:"
                  className="border rounded p-2 text-sm h-24"
                />
              </div>

              <div className="flex justify-between items-center mt-6">
                <p className="text-sm italic">
                  Thank you for your Business
                  <br />
                  VAT Registration Number: GBxxxxxxxxx
                </p>
                <div className="flex gap-3">
                  <Button onClick={() => setIsPayNowOpen(true)}>Pay Now</Button>
                  <Button
                    onClick={() => setIsSendAsPDFOpen(true)}
                    className="bg-sky-600 text-white hover:bg-sky-600/90"
                  >
                    Create & Send as PDF
                  </Button>
                </div>
              </div>
            </div>
          </Card>
          <SendAsPDFDialog
            isOpen={isSendAsPDFOpen}
            onClose={handleCloseSendAsPDF}
          />
          <PayNowDialog isOpen={isPayNowOpen} onClose={handleClosePayNow} />
        </div>
      </div>
    </MainLayout>
  );
}

export default InvoiceDetails;
