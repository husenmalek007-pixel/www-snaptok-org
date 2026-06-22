import { createFileRoute } from "@tanstack/react-router";
import { DevicePageView, buildDevicePageHead } from "@/components/site/DevicePage";
import { DEVICE_PAGES } from "@/lib/device-pages";

const d = DEVICE_PAGES["facebook-android"];

export const Route = createFileRoute("/facebook-video-downloader-android")({
  head: () => buildDevicePageHead(d),
  component: () => <DevicePageView d={d} />,
});
