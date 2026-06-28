"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { mailchimp, newsletterI18n } from "@/resources";
import { Heading, Text, Background, Column, Row } from "@once-ui-system/core";
import { opacity, SpacingToken } from "@once-ui-system/core";

export const Mailchimp: React.FC<React.ComponentProps<typeof Column>> = ({ ...flex }) => {
  const { language } = useLanguage();
  const newsletter = newsletterI18n[language];

  if (newsletter.display === false) return null;

  const skillGroups = newsletter.skillGroups || [];

  return (
    <Column
      overflow="hidden"
      fillWidth
      padding="xl"
      radius="l"
      marginBottom="m"
      horizontal="center"
      align="center"
      background="surface"
      border="neutral-alpha-weak"
      {...flex}
    >
      <Background
        top="0"
        position="absolute"
        mask={{
          x: mailchimp.effects.mask.x,
          y: mailchimp.effects.mask.y,
          radius: mailchimp.effects.mask.radius,
          cursor: mailchimp.effects.mask.cursor,
        }}
        gradient={{
          display: mailchimp.effects.gradient.display,
          opacity: mailchimp.effects.gradient.opacity as opacity,
          x: mailchimp.effects.gradient.x,
          y: mailchimp.effects.gradient.y,
          width: mailchimp.effects.gradient.width,
          height: mailchimp.effects.gradient.height,
          tilt: mailchimp.effects.gradient.tilt,
          colorStart: mailchimp.effects.gradient.colorStart,
          colorEnd: mailchimp.effects.gradient.colorEnd,
        }}
        dots={{
          display: mailchimp.effects.dots.display,
          opacity: mailchimp.effects.dots.opacity as opacity,
          size: mailchimp.effects.dots.size as SpacingToken,
          color: mailchimp.effects.dots.color,
        }}
        grid={{
          display: mailchimp.effects.grid.display,
          opacity: mailchimp.effects.grid.opacity as opacity,
          color: mailchimp.effects.grid.color,
          width: mailchimp.effects.grid.width,
          height: mailchimp.effects.grid.height,
        }}
        lines={{
          display: mailchimp.effects.lines.display,
          opacity: mailchimp.effects.lines.opacity as opacity,
          size: mailchimp.effects.lines.size as SpacingToken,
          thickness: mailchimp.effects.lines.thickness,
          angle: mailchimp.effects.lines.angle,
          color: mailchimp.effects.lines.color,
        }}
      />
      <Column maxWidth="s" horizontal="center" align="center">
        <Text
          marginBottom="8"
          variant="label-default-s"
          onBackground="brand-medium"
          align="center"
        >
          {newsletter.eyebrow}
        </Text>
        <Heading marginBottom="s" variant="display-strong-xs">
          {newsletter.title}
        </Heading>
        <Text wrap="balance" marginBottom="l" variant="body-default-l" onBackground="neutral-weak">
          {newsletter.description}
        </Text>
      </Column>
      <Row fillWidth maxWidth={52} gap="12" wrap horizontal="center" s={{ direction: "column" }}>
        {skillGroups.map((group) => (
          <Column
            key={group.title}
            flex={1}
            minWidth={12}
            padding="m"
            radius="m"
            border="neutral-alpha-weak"
            background="neutral-alpha-weak"
            gap="12"
          >
            <Text variant="heading-strong-s">{group.title}</Text>
            <Row gap="8" wrap>
              {group.skills.map((skill) => (
                <Row
                  key={skill}
                  paddingX="8"
                  paddingY="4"
                  radius="s"
                  background="surface"
                  border="neutral-alpha-weak"
                >
                  <Text variant="label-default-s" onBackground="neutral-strong">
                    {skill}
                  </Text>
                </Row>
              ))}
            </Row>
          </Column>
        ))}
      </Row>
    </Column>
  );
};
