import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import axios from "../api/axios";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { useEditDialog } from "../hooks/useEditDialog";
import { useDialog } from "../hooks/useAddPropertyDialog";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { Pencil } from "lucide-react";

type PropertiesProps = {
  id: number;
  inspection_fee: string;
  name: string;
};

type ActivePropertyProps = {
  id?: number;
  inspection_fee?: string;
  name?: string;
};

const AddProperty = () => {
  const authHeader = useAuthHeader();
  const { isOpen, onOpen, onClose } = useDialog();
  const [isLoading, setIsLoading] = useState(false);
  const [propertyName, setPropertyName] = useState("");
  const [inspectionFee, setInspectionFee] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newPropertyData, setNewPropertyData] = useState({
    newPropertyName: "",
    newInspectionFee: "",
  });
  const { isEditOpen, onEditOpen, onEditClose } = useEditDialog();
  const [inspectionFeeValid, setInspectionFeeValid] = useState(true);
  const [properties, setProperties] = useState<PropertiesProps[]>([]);
  const [newInspectionFeeValid, setNewInspectionFeeValid] = useState(true);
  const [activeProperty, setActiveProperty] = useState<ActivePropertyProps>({});

  const handleShowEditPropertyModal = (property: ActivePropertyProps) => {
    setActiveProperty(property);
    setNewPropertyData((prevData) => ({
      ...prevData,
      newPropertyName: property.name ?? "",
      newInspectionFee: property.inspection_fee ?? "",
    }));
    onEditOpen();
  };

  const handleInspectionFeeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setInspectionFee(value);
      setInspectionFeeValid(true);
    } else {
      setInspectionFee("");
      setInspectionFeeValid(false);
    }
    // setErrors({ ...errors, inspection_fee: "" });
  };

  const handleNewInspectionFeeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      target: { value },
    } = e;
    if (!isNaN(value as unknown as number)) {
      setNewPropertyData({ ...newPropertyData, newInspectionFee: value });
      setNewInspectionFeeValid(true);
    } else {
      setNewPropertyData({ ...newPropertyData, newInspectionFee: value });
      setNewInspectionFeeValid(false);
    }
    // setErrors({ ...errors, inspection_fee: "" });
  };

  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get("/admin/get-properties", {
        headers,
      });
      setProperties(response?.data?.data);
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.post(
        "/admin/add-property",
        { name: propertyName, fee: inspectionFee },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        onClose();
        fetchProperties();
        setPropertyName("");
        setInspectionFee("");
        toast.success(response?.data?.message);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async (
    e: React.FormEvent<HTMLFormElement>,
    id: number | undefined
  ) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.patch(
        `/admin/edit-property/${id}`,
        {
          name: newPropertyData.newPropertyName,
          fee: newPropertyData.newInspectionFee,
        },
        {
          headers,
        }
      );
      if (response?.data?.status) {
        onEditClose();
        fetchProperties();
        setNewPropertyData({
          ...newPropertyData,
          newPropertyName: "",
          newInspectionFee: "",
        });
        toast.success(response?.data?.message);
      }
    } catch (error: any) {
      toast.error(error.response.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return (
    <section className="w-full md:w-1/2 mx-auto mt-4 md:mt-20 space-y-8 px-5 md:px-0">
      <div className="flex justify-between items-center">
        <h2 className="inter-bold text-black">Property Category</h2>
        <button
          onClick={onOpen}
          className="w-fit border-[1px] border-black px-3 py-2 inter-normal text-black rounded-md text-sm"
        >
          Add New
        </button>
      </div>
      <div className="grid grid-cols-1 place-content-start md:place-content-center place-items-start md:place-items-center w-full ">
        <div className="grid grid-cols-1 md:grid-cols-2 place-content-between place-items-start gap-y-6 gap-x-20 w-full relative">
          {isLoading ? (
            <p className="inter-bold text-sm text-black absolute w-full top-20 grid grid-cols-1 place-items-center place-content-center">
              Loading...
            </p>
          ) : (
            properties.map((property) => {
              const { id, name } = property;
              return (
                <div key={id} className="w-full">
                  <div className="flex items-center justify-between w-full">
                    <p className="inter-normal text-sm text-black text-left hover:cursor-pointer">
                      {name}
                    </p>
                    <Pencil
                      size={18}
                      strokeWidth={1}
                      onClick={() => handleShowEditPropertyModal(property)}
                      className="hover:cursor-pointer"
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <Dialog open={isOpen} defaultOpen={isOpen} onOpenChange={onClose} modal>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="inter-bold text-lg text-black">
              Add New Property
            </DialogTitle>
            <form className="space-y-6" onSubmit={(e) => handleSubmit(e)}>
              <div className="w-full">
                <input
                  type="text"
                  placeholder="Property type"
                  name="property_name"
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className={`block bg-[#EAF2ED] w-full h-[48px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                />
              </div>
              <div>
                <div className="relative">
                  <input
                    type="tel"
                    name="inspection_fee"
                    placeholder="Inspection fee"
                    value={inspectionFee}
                    onChange={handleInspectionFeeChange}
                    className="block bg-[#EAF2ED] w-full h-[48px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-8"
                  />
                  <span className="inter-normal text-sm text-black absolute top-[15px] left-4 block">
                    ₦
                  </span>
                </div>
                {inspectionFeeValid ? null : (
                  <p className="inter-normal text-sm text-red-500 block pt-1">
                    Please enter a valid amount
                  </p>
                )}
              </div>
              <button
                type="submit"
                className={`w-full md:w-[360px] h-[40px] mx-auto bg-[#2D7F48] rounded text-white inter-bold text-sm md:text-base mt-8 block`}
              >
                {isSubmitting ? (
                  <div className="flex justify-center">
                    <img src={"/spinner.svg"} alt="" />
                  </div>
                ) : (
                  "Add"
                )}
              </button>
            </form>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog
        open={isEditOpen}
        defaultOpen={isEditOpen}
        onOpenChange={onEditClose}
        modal
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="inter-bold text-lg text-black">
              Edit Property
            </DialogTitle>
            <form
              className="space-y-6"
              onSubmit={(e) => handleEdit(e, activeProperty.id)}
            >
              <div className="w-full">
                <input
                  type="text"
                  placeholder="Property type"
                  name="property_name"
                  value={newPropertyData.newPropertyName}
                  onChange={(e) =>
                    setNewPropertyData({
                      ...newPropertyData,
                      newPropertyName: e.target.value,
                    })
                  }
                  className={`block bg-[#EAF2ED] w-full h-[48px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-4`}
                />
              </div>
              <div>
                <div className="relative">
                  <input
                    type="tel"
                    name="inspection_fee"
                    placeholder="Inspection fee"
                    value={newPropertyData.newInspectionFee}
                    onChange={handleNewInspectionFeeChange}
                    className="block bg-[#EAF2ED] w-full h-[48px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none indent-8"
                  />
                  <span className="inter-normal text-sm text-black absolute top-[15px] left-4 block">
                    ₦
                  </span>
                </div>
                {newInspectionFeeValid ? null : (
                  <p className="inter-normal text-sm text-red-500 block pt-1">
                    Please enter a valid amount
                  </p>
                )}
              </div>
              <button
                type="submit"
                className={`w-full md:w-[360px] h-[40px] mx-auto bg-[#2D7F48] rounded text-white inter-bold text-sm md:text-base mt-8 block`}
              >
                {isSubmitting ? (
                  <div className="flex justify-center">
                    <img src={"/spinner.svg"} alt="" />
                  </div>
                ) : (
                  "Edit"
                )}
              </button>
            </form>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AddProperty;
