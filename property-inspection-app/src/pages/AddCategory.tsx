import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const AddCategory = () => {
  const categories = [
    "Door accessing property",
    "Stairway",
    "Door hinges",
    "Door locks",
    "Conduit wiring",
    "Conduit plumbing",
    "Plumbing leakage",
    "Kitchen sink",
    "Kitchen slab",
    "Paintings",
    "Electrical",
    "Flooring",
    "Kitchen cabinet",
    "Windows nets",
    "Ceiling pop",
    "Bathtubs",
    "Rooms, ",
    "Cabinet",
    "Bedrooms",
  ];

  return (
    <section className="w-full md:w-1/2 mx-auto mt-4 md:mt-20 space-y-8 px-5 md:px-0">
      <div className="flex justify-between items-center">
        <h2 className="inter-bold text-black">Inspection Category</h2>
        <Dialog>
          <DialogTrigger className="w-fit border-[1px] border-black px-3 py-2 inter-normal text-black rounded-md text-sm">
            Add New
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="inter-bold text-lg text-black">
                Add New Inspection Category
              </DialogTitle>
              <form>
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Enter new inspection category"
                    name="inspection_category"
                    className={`block bg-[#EAF2ED] w-full h-[48px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                  />
                </div>
                <button
                  type="button"
                  className={`w-full md:w-[360px] h-[40px] mx-auto bg-[#2D7F48] rounded text-white inter-bold text-sm md:text-base mt-8 block`}
                >
                  Add category
                </button>
              </form>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-1 place-content-center place-items-center w-full ">
        <ul className="grid grid-cols-2 place-content-between place-items-start md:place-items-center gap-y-6 gap-x-20">
          {categories.map((category, index) => {
            return (
              <li
                key={index}
                className="inter-normal text-sm text-black text-left"
              >
                {category}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default AddCategory;
