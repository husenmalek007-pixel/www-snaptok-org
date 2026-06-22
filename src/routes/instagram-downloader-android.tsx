import { createFileRoute } from "@tanstack/react-router";
import { DevicePageView, buildDevicePageHead } from "@/components/site/DevicePage";
import { DEVICE_PAGES } from "@/lib/device-pages";

const d = DEVICE_PAGES["instagram-android"];

export const Route = createFileRoute("/instagram-downloader-android")({
  head: () => buildDevicePageHead(d),
  component: () => <DevicePageView d={d} />,
});