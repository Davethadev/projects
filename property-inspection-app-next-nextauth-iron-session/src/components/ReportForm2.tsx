"use client";

type ReportForm2Data = {
  door_locks: string;
  conduit_wiring: string;
  conduit_plumbing: string;
  plumbing_leakage: string;
  kitchen_sink: string;
  kitchen_slab: string;
  paintings: string;
  electrical: string;
  flooring: string;
};

type ReportForm2Props = ReportForm2Data & {
  updateFields: (fields: Partial<ReportForm2Data>) => void;
};

export default function ReportForm2({
  door_locks,
  conduit_wiring,
  conduit_plumbing,
  plumbing_leakage,
  kitchen_sink,
  kitchen_slab,
  paintings,
  electrical,
  flooring,
  updateFields,
}: ReportForm2Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
      <div className="space-y-12">
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            All door locks and key
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="all-door-locks-and-key"
              type="radio"
              value="1"
              id="excellent-performance-all-door-locks-and-key"
              checked={door_locks === "1"}
              onChange={(e) => updateFields({ door_locks: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-all-door-locks-and-key"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="all-door-locks-and-key"
              type="radio"
              value="2"
              id="satisfactory-all-door-locks-and-key"
              checked={door_locks === "2"}
              onChange={(e) => updateFields({ door_locks: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-all-door-locks-and-key"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="all-door-locks-and-key"
              type="radio"
              value="3"
              id="not-satisfactory-all-door-locks-and-key"
              checked={door_locks === "3"}
              onChange={(e) => updateFields({ door_locks: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-all-door-locks-and-key"
            >
              Not Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="all-door-locks-and-key"
              type="radio"
              value="4"
              id="inapplicable-all-door-locks-and-key"
              checked={door_locks === "4"}
              onChange={(e) => updateFields({ door_locks: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-all-door-locks-and-key"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Conduit wiring bypassed
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-wiring-bypassed"
              type="radio"
              value="1"
              id="excellent-performance-conduit-wiring-bypassed"
              checked={conduit_wiring === "1"}
              onChange={(e) => updateFields({ conduit_wiring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-conduit-wiring-bypassed"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-wiring-bypassed"
              type="radio"
              value="2"
              id="yes-conduit-wiring-bypassed"
              checked={conduit_wiring === "2"}
              onChange={(e) => updateFields({ conduit_wiring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="yes-conduit-wiring-bypassed"
            >
              Yes
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-wiring-bypassed"
              type="radio"
              value="3"
              id="no-conduit-wiring-bypassed"
              checked={conduit_wiring === "3"}
              onChange={(e) => updateFields({ conduit_wiring: e.target.value })}
            />
            <label
              htmlFor="no-conduit-wiring-bypassed"
              className="inter-normal text-black text-sm"
            >
              No
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-wiring-bypassed"
              type="radio"
              value="4"
              id="inapplicable-conduit-wiring-bypassed"
              checked={conduit_wiring === "4"}
              onChange={(e) => updateFields({ conduit_wiring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-conduit-wiring-bypassed"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Conduit plumbing bypassed
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-plumbing-bypassed"
              type="radio"
              value="1"
              id="excellent-performance"
              checked={conduit_plumbing === "1"}
              onChange={(e) =>
                updateFields({ conduit_plumbing: e.target.value })
              }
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
              name="conduit-plumbing-bypassed"
              type="radio"
              value="2"
              id="yes"
              checked={conduit_plumbing === "2"}
              onChange={(e) =>
                updateFields({ conduit_plumbing: e.target.value })
              }
            />
            <label className="inter-normal text-black text-sm" htmlFor="yes">
              Yes
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-plumbing-bypassed"
              type="radio"
              value="3"
              id="no"
              checked={conduit_plumbing === "3"}
              onChange={(e) =>
                updateFields({ conduit_plumbing: e.target.value })
              }
            />
            <label className="inter-normal text-black text-sm" htmlFor="no">
              No
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="conduit-plumbing-bypassed"
              type="radio"
              value="4"
              id="inapplicable"
              checked={conduit_plumbing === "4"}
              onChange={(e) =>
                updateFields({ conduit_plumbing: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable"
            >
              Inapplicable
            </label>
          </div>
        </div>
      </div>
      <div className="space-y-12">
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Plumbing piping leakage
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="plumbing-piping-leakage"
              type="radio"
              value="1"
              id="excellent-performance-plumbing-piping-leakage"
              checked={plumbing_leakage === "1"}
              onChange={(e) =>
                updateFields({ plumbing_leakage: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-plumbing-piping-leakage"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="plumbing-piping-leakage"
              type="radio"
              value="2"
              id="yes-plumbing-piping-leakage"
              checked={plumbing_leakage === "2"}
              onChange={(e) =>
                updateFields({ plumbing_leakage: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="yes-plumbing-piping-leakage"
            >
              Yes
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="plumbing-piping-leakage"
              type="radio"
              value="3"
              id="no-plumbing-piping-leakage"
              checked={plumbing_leakage === "3"}
              onChange={(e) =>
                updateFields({ plumbing_leakage: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="no-plumbing-piping-leakage"
            >
              No
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="plumbing-piping-leakage"
              type="radio"
              value="4"
              id="inapplicable-plumbing-piping-leakage"
              checked={plumbing_leakage === "4"}
              onChange={(e) =>
                updateFields({ plumbing_leakage: e.target.value })
              }
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-plumbing-piping-leakage"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">Kitchen sink</h2>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-sink"
              type="radio"
              value="1"
              id="excellent-performance-kitchen-sink"
              checked={kitchen_sink === "1"}
              onChange={(e) => updateFields({ kitchen_sink: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-kitchen-sink"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-sink"
              type="radio"
              value="2"
              id="satisfactory-kitchen-sink"
              checked={kitchen_sink === "2"}
              onChange={(e) => updateFields({ kitchen_sink: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-kitchen-sink"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-sink"
              type="radio"
              value="3"
              id="not-satisfactory-kitchen-sink"
              checked={kitchen_sink === "3"}
              onChange={(e) => updateFields({ kitchen_sink: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-kitchen-sink"
            >
              Not satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-sink"
              type="radio"
              value="4"
              id="inapplicable-kitchen-sink"
              checked={kitchen_sink === "4"}
              onChange={(e) => updateFields({ kitchen_sink: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-kitchen-sink"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">Kitchen slab</h2>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-slab"
              type="radio"
              value="1"
              id="excellent-performance-kitchen-slab"
              checked={kitchen_slab === "1"}
              onChange={(e) => updateFields({ kitchen_slab: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-kitchen-slab"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-slab"
              type="radio"
              value="2"
              id="satisfactory-kitchen-slab"
              checked={kitchen_slab === "2"}
              onChange={(e) => updateFields({ kitchen_slab: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-kitchen-slab"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-slab"
              type="radio"
              value="3"
              id="not-satisfactory-kitchen-slab"
              checked={kitchen_slab === "3"}
              onChange={(e) => updateFields({ kitchen_slab: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-kitchen-slab"
            >
              Not satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="kitchen-slab"
              type="radio"
              value="4"
              id="inapplicable-kitchen-slab"
              checked={kitchen_slab === "4"}
              onChange={(e) => updateFields({ kitchen_slab: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-kitchen-slab"
            >
              Inapplicable
            </label>
          </div>
        </div>
      </div>
      <div className="space-y-12">
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">Paintings</h2>
          <div className="flex gap-2 items-center">
            <input
              name="paintings"
              type="radio"
              value="1"
              id="excellent-performance-paintings"
              checked={paintings === "1"}
              onChange={(e) => updateFields({ paintings: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-paintings"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="paintings"
              type="radio"
              value="2"
              id="yes-paintings"
              checked={paintings === "2"}
              onChange={(e) => updateFields({ paintings: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="yes-paintings"
            >
              Yes
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="paintings"
              type="radio"
              value="3"
              id="no-paintings"
              checked={paintings === "3"}
              onChange={(e) => updateFields({ paintings: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="no-paintings"
            >
              No
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="paintings"
              type="radio"
              value="4"
              id="inapplicable-paintings"
              checked={paintings === "4"}
              onChange={(e) => updateFields({ paintings: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-paintings"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">Electrical</h2>
          <div className="flex gap-2 items-center">
            <input
              name="electrical"
              type="radio"
              value="1"
              id="excellent-performance-electrical"
              checked={electrical === "1"}
              onChange={(e) => updateFields({ electrical: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-electrical"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="electrical"
              type="radio"
              value="2"
              id="satisfactory-electrical"
              checked={electrical === "2"}
              onChange={(e) => updateFields({ electrical: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-electrical"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="electrical"
              type="radio"
              value="3"
              id="not-satisfactory-electrical"
              checked={electrical === "3"}
              onChange={(e) => updateFields({ electrical: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-electrical"
            >
              Not satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="electrical"
              type="radio"
              value="4"
              id="inapplicable-electrical"
              checked={electrical === "4"}
              onChange={(e) => updateFields({ electrical: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-electrical"
            >
              Inapplicable
            </label>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="inter-bold text-black text-base">
            Entire tiling/flooring
          </h2>
          <div className="flex gap-2 items-center">
            <input
              name="entire-tiling/flooring"
              type="radio"
              value="1"
              id="excellent-performance-entire-tiling/flooring"
              checked={flooring === "1"}
              onChange={(e) => updateFields({ flooring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="excellent-performance-entire-tiling/flooring"
            >
              Excellent performance
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="entire-tiling/flooring"
              type="radio"
              value="2"
              id="satisfactory-entire-tiling/flooring"
              checked={flooring === "2"}
              onChange={(e) => updateFields({ flooring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="satisfactory-entire-tiling/flooring"
            >
              Satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="entire-tiling/flooring"
              type="radio"
              value="3"
              id="not-satisfactory-entire-tiling/flooring"
              checked={flooring === "3"}
              onChange={(e) => updateFields({ flooring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="not-satisfactory-entire-tiling/flooring"
            >
              Not satisfactory
            </label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              name="entire-tiling/flooring"
              type="radio"
              value="4"
              id="inapplicable-entire-tiling/flooring"
              checked={flooring === "4"}
              onChange={(e) => updateFields({ flooring: e.target.value })}
            />
            <label
              className="inter-normal text-black text-sm"
              htmlFor="inapplicable-entire-tiling/flooring"
            >
              Inapplicable
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
