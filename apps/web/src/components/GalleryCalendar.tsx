import { useState } from "react";
import { Anchor, Badge, Button, Container, Group, Modal, Stack, Text, Title } from "@mantine/core";
import CustomMantineProvider from "@/src/stores/CustomMantineProvider";
import type { GalleryCalendarDay, GalleryCalendarMonth } from "@/src/lib/gallery";
import { galleryPlaceholderStyle } from "@/src/particle-hero/placeholder-style";
import classes from "./GalleryCalendar.module.css";

export interface IGalleryCalendarProps {
  months: GalleryCalendarMonth[];
}

export default function GalleryCalendar({ months }: IGalleryCalendarProps) {
  const [selectedDay, setSelectedDay] = useState<GalleryCalendarDay | null>(null);
  const totalPhotos = months.reduce(
    (sum, month) => sum + month.days.filter((day) => day.image !== null).length,
    0,
  );
  const totalDays = months.reduce((sum, month) => sum + month.days.length, 0);

  const selectedImage = selectedDay?.image ?? null;
  const modalTitle =
    selectedImage?.target?.title ??
    (selectedDay ? `${selectedDay.monthDay} · ${selectedImage?.dateText ?? ""}` : "");

  return (
    <CustomMantineProvider>
      <Container size="xl" py="xl" className={classes.wrapper} data-gallery-calendar>
        <Stack gap="lg">
          <Stack gap={4}>
            <Group justify="space-between" align="baseline" wrap="wrap">
              <Title order={1}># Gallery</Title>
              <Text size="sm" c="dimmed" data-gallery-summary>
                {totalPhotos} / {totalDays} days captured
              </Text>
            </Group>
            <Text size="sm" c="dimmed">
              A single-year calendar flattened across all years — at most one ParticleHero image for
              each month and day. Click any photo to enlarge or open its story.
            </Text>
          </Stack>

          <div className={classes.monthsGrid}>
            {months.map((month) => {
              const monthCount = month.days.filter((d) => d.image !== null).length;
              return (
                <section
                  key={month.month}
                  className={classes.monthCard}
                  aria-label={month.name}
                  data-gallery-month={String(month.month).padStart(2, "0")}
                >
                  <Group justify="space-between" align="baseline" mb="sm">
                    <Title order={2} size="h4">
                      {month.name}
                    </Title>
                    <Text size="xs" c="dimmed">
                      {monthCount}/{month.days.length}
                    </Text>
                  </Group>

                  <div className={classes.daysGrid}>
                    {month.days.map((day) => {
                      if (!day.image) {
                        return (
                          <div
                            key={day.monthDay}
                            className={`${classes.dayCellBase} ${classes.emptyDay}`}
                            data-gallery-day={day.monthDay}
                            data-empty="true"
                          >
                            <span className={classes.dayNumber}>{day.day}</span>
                          </div>
                        );
                      }

                      const label = day.image.target?.title
                        ? `${day.monthDay} — ${day.image.target.title}`
                        : `${day.monthDay} — ${day.image.dateText}`;
                      const placeholderStyle = galleryPlaceholderStyle(day.image.heroImage);

                      return (
                        <button
                          key={day.monthDay}
                          type="button"
                          className={`${classes.dayCellBase} ${classes.populatedDay}`}
                          style={placeholderStyle}
                          aria-label={label}
                          data-gallery-day={day.monthDay}
                          data-empty="false"
                          onClick={() => setSelectedDay(day)}
                        >
                          <img
                            src={day.image.heroImage.url}
                            alt={day.image.target?.title ?? day.monthDay}
                            loading="lazy"
                            decoding="async"
                            className={classes.dayImage}
                          />
                          <span className={classes.dayNumber}>{day.day}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </Stack>

        <Modal
          opened={selectedDay !== null}
          onClose={() => setSelectedDay(null)}
          title={modalTitle}
          size="lg"
          centered
        >
          {selectedDay && selectedImage && (
            <Stack gap="md">
              <div
                className={classes.modalImageFrame}
                style={galleryPlaceholderStyle(selectedImage.heroImage)}
              >
                <img
                  src={selectedImage.heroImage.url}
                  alt={selectedImage.target?.title ?? selectedDay.monthDay}
                  className={classes.modalImage}
                />
              </div>

              <Group justify="space-between" align="center" wrap="wrap" gap="sm">
                <Group gap="xs">
                  <Badge variant="light" data-gallery-modal-month-day>
                    {selectedDay.monthDay}
                  </Badge>
                  <Badge variant="outline" color="gray" data-gallery-modal-date>
                    {selectedImage.dateText}
                  </Badge>
                </Group>

                {selectedImage.target && (
                  <Button
                    component="a"
                    href={selectedImage.target.href}
                    variant="light"
                    size="sm"
                    data-gallery-modal-link
                  >
                    {selectedImage.target.kind === "podcast" ? "Open podcast episode" : "Open post"}
                  </Button>
                )}
              </Group>

              {selectedImage.target?.title && (
                <Text size="sm" c="dimmed">
                  <Anchor href={selectedImage.target.href} c="inherit">
                    {selectedImage.target.title}
                  </Anchor>
                </Text>
              )}
            </Stack>
          )}
        </Modal>
      </Container>
    </CustomMantineProvider>
  );
}
