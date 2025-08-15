"use client";

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { useDialog } from "@/hooks/useDialog";

type ReportForm3Data = {
  kitchen_cabinet: string;
  windows_nets: string;
  ceiling_pop: string;
  bathtubs: string;
  rooms_bedrooms_cabinet: string;
  overall: string;
};

type ReportForm3Props = ReportForm3Data & {
  updateFields: (fields: Partial<ReportForm3Data>) => void;
};

export default function ReportForm3({
  kitchen_cabinet,
  windows_nets,
  ceiling_pop,
  bathtubs,
  rooms_bedrooms_cabinet,
  overall,
  updateFields,
}: ReportForm3Props) {
  // const { isOpen, onOpen, onClose } = useDialog();
  return (
    <>
      {/* <button
        onClick={onOpen}
        className="bg-[#EAF2ED] w-full md:w-[260px] h-[55px] rounded border-[1px] border-[#C3C3C3] border-dashed text-base text-black inter-normal md:hidden"
      >
        Add
      </button> */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-6 relative w-full md:w-3/4">
        <div className="space-y-12">
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">Kitchen Cabinet</h2>
            <div className="flex gap-2 items-center">
              <input
                name="kitchen-cabinet"
                type="radio"
                value="1"
                id="excellent-performance-kitchen-cabinet"
                checked={kitchen_cabinet === "1"}
                onChange={(e) =>
                  updateFields({ kitchen_cabinet: e.target.value })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-kitchen-cabinet"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="kitchen-cabinet"
                type="radio"
                value="2"
                id="satisfactory-kitchen-cabinet"
                checked={kitchen_cabinet === "2"}
                onChange={(e) =>
                  updateFields({ kitchen_cabinet: e.target.value })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="satisfactory-kitchen-cabinet"
              >
                Satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="kitchen-cabinet"
                type="radio"
                value="3"
                id="not-satisfactory-kitchen-cabinet"
                checked={kitchen_cabinet === "3"}
                onChange={(e) =>
                  updateFields({ kitchen_cabinet: e.target.value })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="not-satisfactory-kitchen-cabinet"
              >
                Not Satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="kitchen-cabinet"
                type="radio"
                value="4"
                id="inapplicable-kitchen-cabinet"
                checked={kitchen_cabinet === "4"}
                onChange={(e) =>
                  updateFields({ kitchen_cabinet: e.target.value })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-kitchen-cabinet"
              >
                Inapplicable
              </label>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">
              Windows & nets in the apartment
            </h2>
            <div className="flex gap-2 items-center">
              <input
                name="windows-nets-in-the-apartment"
                type="radio"
                value="1"
                id="excellent-performance-windows-nets-in-the-apartment"
                checked={windows_nets === "1"}
                onChange={(e) =>
                  updateFields({
                    windows_nets: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-windows-nets-in-the-apartment"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="windows-nets-in-the-apartment"
                type="radio"
                value="2"
                id="yes-windows-nets-in-the-apartment"
                checked={windows_nets === "2"}
                onChange={(e) =>
                  updateFields({
                    windows_nets: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="yes-windows-nets-in-the-apartment"
              >
                Yes
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="windows-nets-in-the-apartment"
                type="radio"
                value="3"
                id="no-windows-nets-in-the-apartment"
                checked={windows_nets === "3"}
                onChange={(e) =>
                  updateFields({
                    windows_nets: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="no-windows-nets-in-the-apartment"
              >
                No
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="windows-nets-in-the-apartment"
                type="radio"
                value="4"
                id="inapplicable-windows-nets-in-the-apartment"
                checked={windows_nets === "4"}
                onChange={(e) =>
                  updateFields({
                    windows_nets: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-windows-nets-in-the-apartment"
              >
                Inapplicable
              </label>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">Ceiling/POP</h2>
            <div className="flex gap-2 items-center">
              <input
                name="ceiling/POP"
                type="radio"
                value="1"
                id="excellent-performance-ceiling/POP"
                checked={ceiling_pop === "1"}
                onChange={(e) =>
                  updateFields({
                    ceiling_pop: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-ceiling/POP"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="ceiling/POP"
                type="radio"
                value="2"
                id="yes-ceiling/POP"
                checked={ceiling_pop === "2"}
                onChange={(e) =>
                  updateFields({
                    ceiling_pop: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="yes-ceiling/POP"
              >
                Yes
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="ceiling/POP"
                type="radio"
                value="3"
                id="no-ceiling/POP"
                checked={ceiling_pop === "3"}
                onChange={(e) =>
                  updateFields({
                    ceiling_pop: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="no-ceiling/POP"
              >
                No
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="ceiling/POP"
                type="radio"
                value="4"
                id="inapplicable-ceiling/POP"
                checked={ceiling_pop === "4"}
                onChange={(e) =>
                  updateFields({
                    ceiling_pop: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-ceiling/POP"
              >
                Inapplicable
              </label>
            </div>
          </div>
        </div>
        <div className="space-y-12">
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">Bathtubs/Baths</h2>
            <div className="flex gap-2 items-center">
              <input
                name="bathtubs/baths"
                type="radio"
                value="1"
                id="excellent-performance-bathtubs/baths"
                checked={bathtubs === "1"}
                onChange={(e) =>
                  updateFields({
                    bathtubs: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-bathtubs/baths"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="bathtubs/baths"
                type="radio"
                value="2"
                id="yes-bathtubs/baths"
                checked={bathtubs === "2"}
                onChange={(e) =>
                  updateFields({
                    bathtubs: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="yes-bathtubs/baths"
              >
                Yes
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="bathtubs/baths"
                type="radio"
                value="3"
                id="no-bathtubs/baths"
                checked={bathtubs === "3"}
                onChange={(e) =>
                  updateFields({
                    bathtubs: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="no-bathtubs/baths"
              >
                No
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="bathtubs/baths"
                type="radio"
                value="4"
                id="inapplicable-bathtubs/baths"
                checked={bathtubs === "4"}
                onChange={(e) =>
                  updateFields({
                    bathtubs: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-bathtubs/baths"
              >
                Inapplicable
              </label>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">
              Rooms, Bedrooms and Cabinets
            </h2>
            <div className="flex gap-2 items-center">
              <input
                name="rooms-bedrooms-and-cabinets"
                type="radio"
                value="1"
                id="excellent-performance-rooms-bedrooms-and-cabinets"
                checked={rooms_bedrooms_cabinet === "1"}
                onChange={(e) =>
                  updateFields({
                    rooms_bedrooms_cabinet: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-rooms-bedrooms-and-cabinets"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="rooms-bedrooms-and-cabinets"
                type="radio"
                value="2"
                id="satisfactory-rooms-bedrooms-and-cabinets"
                checked={rooms_bedrooms_cabinet === "2"}
                onChange={(e) =>
                  updateFields({
                    rooms_bedrooms_cabinet: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="satisfactory-rooms-bedrooms-and-cabinets"
              >
                Satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="rooms-bedrooms-and-cabinets"
                type="radio"
                value="3"
                id="not-satisfactory-rooms-bedrooms-and-cabinets"
                checked={rooms_bedrooms_cabinet === "3"}
                onChange={(e) =>
                  updateFields({
                    rooms_bedrooms_cabinet: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="not-satisfactory-rooms-bedrooms-and-cabinets"
              >
                Not satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="rooms-bedrooms-and-cabinets"
                type="radio"
                value="4"
                id="inapplicable-rooms-bedrooms-and-cabinets"
                checked={rooms_bedrooms_cabinet === "4"}
                onChange={(e) =>
                  updateFields({
                    rooms_bedrooms_cabinet: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-rooms-bedrooms-and-cabinets"
              >
                Inapplicable
              </label>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="inter-bold text-black text-base">Overall Grade</h2>
            <div className="flex gap-2 items-center">
              <input
                name="overall-grade"
                type="radio"
                value="1"
                id="excellent-performance-overall-grade"
                checked={overall === "1"}
                onChange={(e) =>
                  updateFields({
                    overall: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="excellent-performance-overall-grade"
              >
                Excellent performance
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="overall-grade"
                type="radio"
                value="2"
                id="satisfactory-overall-grade"
                checked={overall === "2"}
                onChange={(e) =>
                  updateFields({
                    overall: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="satisfactory-overall-grade"
              >
                Satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="overall-grade"
                type="radio"
                value="3"
                id="not-satisfactory-overall-grade"
                checked={overall === "3"}
                onChange={(e) =>
                  updateFields({
                    overall: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="not-satisfactory-overall-grade"
              >
                Not satisfactory
              </label>
            </div>
            <div className="flex gap-2 items-center">
              <input
                name="overall-grade"
                type="radio"
                value="4"
                id="inapplicable-overall-grade"
                checked={overall === "4"}
                onChange={(e) =>
                  updateFields({
                    overall: e.target.value,
                  })
                }
              />
              <label
                className="inter-normal text-black text-sm"
                htmlFor="inapplicable-overall-grade"
              >
                Inapplicable
              </label>
            </div>
          </div>
        </div>
      </div>
      {/* <button
        type="button"
        onClick={onOpen}
        className="absolute top-32 right-6 bg-[#EAF2ED] w-full md:w-[260px] h-[55px] rounded border-[1px] border-[#C3C3C3] border-dashed text-base text-black inter-normal hidden md:block"
      >
        Add
      </button>
      <Dialog open={isOpen} defaultOpen={isOpen} onOpenChange={onClose} modal>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="inter-bold text-base text-black text-center">
              Add Criteria
            </DialogTitle>
          </DialogHeader>
          <form>
            <div className="grid grid-cols-1 gap-1 w-1/2 mx-auto">
              <div className="flex gap-2 items-center">
                <input
                  name="criteria"
                  type="radio"
                  value="1"
                  id="excellent-performance"
                />
                <label
                  className="inter-normal text-black text-sm"
                  htmlFor="excellent-performance"
                >
                  Excellent performance
                </label>
              </div>
              <div className="flex gap-2 items-center">
                <input
                  name="criteria"
                  type="radio"
                  value="2"
                  id="satisfactory"
                />
                <label
                  className="inter-normal text-black text-sm"
                  htmlFor="satisfactory"
                >
                  Satisfactory
                </label>
              </div>
              <div className="flex gap-2 items-center">
                <input
                  name="criteria"
                  type="radio"
                  value="3"
                  id="not-satisfactory"
                />
                <label
                  className="inter-normal text-black text-sm"
                  htmlFor="not-satisfactory"
                >
                  Not Satisfactory
                </label>
              </div>
              <div className="flex gap-2 items-center">
                <input
                  name="criteria"
                  type="radio"
                  value="4"
                  id="inapplicable"
                />
                <label
                  className="inter-normal text-black text-sm"
                  htmlFor="inapplicable"
                >
                  Inapplicable
                </label>
              </div>
              <button className="w-36 mx-auto h-10 mt-10 bg-[#2D7F48] rounded inter-bold text-white text-sm text-center">
                Submit
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog> */}
    </>
  );
}
