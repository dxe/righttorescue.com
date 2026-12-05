import { useThermometer, type ThermometerOptions } from "donation-thermometer";

const dollars = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

/**
 * Shows the amount raised toward a goal. The site is a static export, so the
 * numbers are fetched after hydration and refreshed while the page is open.
 * While loading it renders a same-sized placeholder so nothing shifts, and if
 * the first load fails it renders nothing.
 */
export const DonationThermometer = ({
  config,
}: {
  config: ThermometerOptions;
}) => {
  const state = useThermometer(config);
  if (state.status === "failed") return null;
  const ready = state.status === "ready" ? state : null;

  return (
    <div
      className={`tw-flex tw-w-full tw-flex-col tw-gap-4 tw-rounded-lg tw-bg-white tw-px-4 tw-py-6 tw-text-left tw-shadow-md ${
        ready ? "" : "tw-animate-pulse"
      }`}
      aria-busy={!ready}
    >
      <div className="tw-flex tw-items-end tw-justify-between tw-gap-4">
        <div className="tw-flex tw-flex-col tw-gap-1 md:tw-flex-row md:tw-items-center md:tw-gap-3">
          <span className="tw-text-2xl tw-font-bold tw-text-gray-900">
            {ready ? dollars(ready.raised) : "$—"}
          </span>
          <span className="tw-whitespace-nowrap tw-text-sm tw-text-gray-600">
            {ready
              ? `${ready.count.toLocaleString("en-US")} donations`
              : "Loading donations"}
          </span>
        </div>
        <div className="tw-text-right tw-text-sm tw-text-gray-600">
          <span className="tw-uppercase">Goal</span>{" "}
          <span className="tw-font-bold tw-text-gray-900">
            {ready ? dollars(ready.goal) : "—"}
          </span>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label="Raised toward goal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={ready ? Math.round(ready.percent) : undefined}
        className="tw-h-5 tw-w-full tw-overflow-hidden tw-rounded-full tw-bg-gray-200"
      >
        <div
          className="tw-h-full tw-rounded-full tw-bg-[#3974bd] tw-transition-[width] tw-duration-700"
          style={{ width: `${ready?.percent ?? 0}%` }}
        />
      </div>
    </div>
  );
};
