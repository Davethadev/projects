import {
  DropdownMenu,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

import { useDropdownMenu } from "@/hooks/useDropdownMenu";

type DropdownMenuComponentProps = {
  index: number;
  showCurrentUser: (i: number) => void;
};

const DropdownMenuComponent: React.FC<DropdownMenuComponentProps> = ({
  index,
  showCurrentUser,
}) => {
  const { isMenuOpen, onMenuClose } = useDropdownMenu();
  return (
    <DropdownMenu
      open={isMenuOpen}
      defaultOpen={isMenuOpen}
      onOpenChange={onMenuClose}
      modal
    >
      <DropdownMenuContent className="p-3 w-[150px]">
        <div className="space-y-2 w-[90%] mx-auto">
          <button
            onClick={() => showCurrentUser(index)}
            className="inter-normal text-black text-sm text-left w-full"
          >
            Edit
          </button>
          <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
          <button className="inter-normal text-black text-sm text-left w-full">
            Suspend
          </button>
          <div className="w-full h-[1px] bg-[#C3C3C3]"></div>
          <button className="inter-normal text-[#AE1E1E] text-sm text-left w-full">
            Delete
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DropdownMenuComponent;
