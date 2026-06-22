import { createFileRoute } from "@tanstack/react-router";
import { DevicePageView, buildDevicePageHead } from "@/components/site/DevicePage";
import { DEVICE_PAGES } from "@/lib/device-pages";

const d = DEVICE_PAGES["instagram-iphone"];

export const Route = createFileRoute("/instagram-downloader-iphone")({
  head: () => buildDevicePageHead(d),
  component: () => <DevicePageView d={d} />,
});