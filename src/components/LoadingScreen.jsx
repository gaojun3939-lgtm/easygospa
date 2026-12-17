"use client"
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import BrandMark from "./BrandMark";
import { isFriendPayPath } from "@/lib/friendPay.mjs";
import { isCustomerBookPath } from "@/lib/customerLanding.mjs";

export default function LoadingScreen() {
  const pathname = usePathname();
  // 推荐页不出全站加载画面：客人从聊天点进来要马上看到按钮（2026-11-03）
  // 找朋友付付款页（/pay/<链接号>）也不出：朋友点开要马上看到付多少（2026-12-01）
  // 给客人的广告页 /book 也不出（12-18）：从脸书广告点进来要马上看到第一屏
  if (pathname === "/" || pathname?.startsWith("/r/") || pathname?.startsWith("/join/") || isFriendPayPath(pathname) || isCustomerBookPath(pathname)) return null;
  return <LoadingOverlay />;
}

function LoadingOverlay() {
  const t = useTranslations("common");
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 10);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 bg-gradient-to-br from-[#F7F4EE] via-white to-[#F5E6D8] z-60 flex flex-col md:hidden items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center mb-8"
          >
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BrandMark size={120} />
            </motion.div>

            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center mt-6"
            >
              <p className="font-serif text-4xl font-bold text-[#64734F] mb-2">
                EasyGoSpa
              </p>
              <p className="text-sm text-gray-600 tracking-widest uppercase">
                {t("tagline")}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#64734F] to-[#55633F] rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-sm text-gray-500 mt-4 font-medium"
          >
            {t("loading")}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
