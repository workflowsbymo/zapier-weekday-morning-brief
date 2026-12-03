import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();

const InputSchema = z.object({
  "3fa4a2a2": z.string().describe("Full name"),
  "5a62b9ca": z.string().describe("Email"),
  "76603bb8": z.string().describe("Phone number"),
  "529e2adb": z.string().describe("Company name"),
  "1421c4bd": z.string().describe("Type of inquiry"),
  "640ba272": z.string().describe("Budget"),
  "0eb02fb5": z.string().describe("Message"),
});

type Input = z.infer<typeof InputSchema>;

export default defineDurable<Input>(
  "customer-inquiry-workflow",
  async (ctx, input) => {
    const formatterTextLineItem = {
      output: String(input["3fa4a2a2"] ?? "")
        .split("\n")
        .filter(Boolean)
        .map((_item) =>
          (() => {
            const _s = String(_item ?? "");
            return _s.replace(
              /\p{L}+/gu,
              (_w) => _w[0].toUpperCase() + _w.slice(1).toLowerCase(),
            );
          })(),
        )
        .join("\n"),
    };

    const googleSheetsV2AddRow = await ctx.step(
      "Add Row in Google Sheets V2",
      async () => {
        return sdk.runAction({
          app: "google-sheets",
          actionType: "write",
          action: "add_row",
          connection: "google_sheets_connection",
          inputs: {
            timezone: false,
            drive: "",
            spreadsheet: "1zl9nCfxljkeSxp_rNt7YHzh3U0NqI4n9gDVulXEplX4",
            worksheet: "0",
            COL$A: formatterTextLineItem.output,
            COL$B: input["5a62b9ca"],
            COL$C: input["76603bb8"],
            COL$D: input["529e2adb"],
            COL$E: input["1421c4bd"],
            COL$F: input["640ba272"],
            COL$G: input["0eb02fb5"],
          },
        });
      },
    );

    const aAbove500 = !(
      String(input["640ba272"]).toLowerCase() === "below $500"
    );

    if (aAbove500) {
      const formatterTextLineItem1 = {
        output: String(formatterTextLineItem.output ?? "")
          .split("\n")
          .filter(Boolean)
          .map((_item) =>
            (() => {
              const _s = String(_item ?? "");
              if (!_s) return "";
              const _expand = (_v) =>
                [
                  ["[:space:]", " "],
                  ["[:s:]", " "],
                  ["[:tab:]", "\t"],
                  ["[:t:]", "\t"],
                  ["[:newline:]", "\n"],
                  ["[:n:]", "\n"],
                  ["[:return:]", "\r"],
                  ["[:r:]", "\r"],
                ].reduce((_a, [_k, _w]) => _a.replaceAll(_k, _w), _v);
              const _sep = _expand(String(" " ?? ""));
              const _idx = String("0" ?? "0");
              const _parts = _sep
                ? _s.split(_sep)
                : _s.split(/\s+/).filter(Boolean);
              if (_idx === "all") return _parts.join("\n");
              if (_idx === "fields")
                return _parts
                  .map((_v, _i) => "Item " + (_i + 1) + ": " + _v)
                  .join("\n");
              const _n = /^[+-]?\d+$/.test(_idx.trim())
                ? parseInt(_idx, 10)
                : 0;
              return (_n < 0 ? _parts[_parts.length + _n] : _parts[_n]) ?? "";
            })(),
          )
          .join("\n"),
      };

      const delayDelayFor = await (async () => {
        const releaseAt = await ctx.step(
          "Delay For in Delay (Release At)",
          async () => {
            return new Date(Date.now() + 30 * 60 * 1000).toISOString();
          },
        );
        await ctx.wait({ name: "Delay For in Delay", seconds: 30 * 60 });
        return { id: "388406721", release_at: releaseAt };
      })();

      const googleMailV2Message = await ctx.step(
        "Message in Google Mail V2",
        async () => {
          return sdk.runAction({
            app: "gmail",
            actionType: "write",
            action: "message",
            connection: "gmail_connection",
            inputs: {
              body_type: "plain",
              render_signature_in_html: false,
              signature_delimiter: true,
              send_to_groups: false,
              to: [input["5a62b9ca"]],
              subject: "Thanks for reaching out",
              body: `Hi ${formatterTextLineItem1.output},\n\nThanks for your inquiry - our team has received it and will be in touch with you shortly.\n\nBest regards,\nThe Team`,
            },
          });
        },
      );

      const googleMailV2Message1 = await ctx.step(
        "Message in Google Mail V2 2",
        async () => {
          return sdk.runAction({
            app: "gmail",
            actionType: "write",
            action: "message",
            connection: "gmail_connection",
            inputs: {
              body_type: "plain",
              render_signature_in_html: false,
              signature_delimiter: true,
              send_to_groups: false,
              to: ["mosesokoroafor96@gmail.com"],
              subject: `New lead (above $500) - ${formatterTextLineItem.output}`,
              body: `New inquiry received from the website form.\n\nName: ${formatterTextLineItem.output}\nEmail: ${input["5a62b9ca"]}\nPhone: ${input["76603bb8"]}\nCompany: ${input["529e2adb"]}\nType of inquiry: ${input["1421c4bd"]}\nBudget: ${input["640ba272"]}\nMessage: ${input["0eb02fb5"]}`,
            },
          });
        },
      );
    }

    const bBelow500 = String(input["640ba272"]).toLowerCase() === "below $500";

    if (bBelow500) {
      const formatterTextLineItem2 = {
        output: String(formatterTextLineItem.output ?? "")
          .split("\n")
          .filter(Boolean)
          .map((_item) =>
            (() => {
              const _s = String(_item ?? "");
              if (!_s) return "";
              const _expand = (_v) =>
                [
                  ["[:space:]", " "],
                  ["[:s:]", " "],
                  ["[:tab:]", "\t"],
                  ["[:t:]", "\t"],
                  ["[:newline:]", "\n"],
                  ["[:n:]", "\n"],
                  ["[:return:]", "\r"],
                  ["[:r:]", "\r"],
                ].reduce((_a, [_k, _w]) => _a.replaceAll(_k, _w), _v);
              const _sep = _expand(String(" " ?? ""));
              const _idx = String("0" ?? "0");
              const _parts = _sep
                ? _s.split(_sep)
                : _s.split(/\s+/).filter(Boolean);
              if (_idx === "all") return _parts.join("\n");
              if (_idx === "fields")
                return _parts
                  .map((_v, _i) => "Item " + (_i + 1) + ": " + _v)
                  .join("\n");
              const _n = /^[+-]?\d+$/.test(_idx.trim())
                ? parseInt(_idx, 10)
                : 0;
              return (_n < 0 ? _parts[_parts.length + _n] : _parts[_n]) ?? "";
            })(),
          )
          .join("\n"),
      };

      const delayDelayFor1 = await (async () => {
        const releaseAt = await ctx.step(
          "Delay For in Delay (Release At) 2",
          async () => {
            return new Date(Date.now() + 30 * 60 * 1000).toISOString();
          },
        );
        await ctx.wait({ name: "Delay For in Delay 2", seconds: 30 * 60 });
        return { id: "388410520", release_at: releaseAt };
      })();

      const googleMailV2Message2 = await ctx.step(
        "Message in Google Mail V2 3",
        async () => {
          return sdk.runAction({
            app: "gmail",
            actionType: "write",
            action: "message",
            connection: "gmail_connection",
            inputs: {
              body_type: "plain",
              render_signature_in_html: false,
              signature_delimiter: true,
              send_to_groups: false,
              body: `Hi ${formatterTextLineItem2.output},\n\nThank you for reaching out. Based on the budget you shared, our current service may not be the best fit right now - but we would love to stay in touch and help where we can.\n\nWarm regards,\nThe Team`,
              subject: "Thank you for your interest",
              to: [input["5a62b9ca"]],
            },
          });
        },
      );

      const googleMailV2Message3 = await ctx.step(
        "Message in Google Mail V2 4",
        async () => {
          return sdk.runAction({
            app: "gmail",
            actionType: "write",
            action: "message",
            connection: "gmail_connection",
            inputs: {
              body_type: "plain",
              render_signature_in_html: false,
              signature_delimiter: true,
              send_to_groups: false,
              to: ["mosesokoroafor96@gmail.com"],
              subject: `New lead (below $500) - ${formatterTextLineItem.output}`,
              body: `New inquiry received from the website form.\n\nName: ${formatterTextLineItem.output}\nEmail: ${input["5a62b9ca"]}\nPhone: ${input["76603bb8"]}\nCompany: ${input["529e2adb"]}\nType of inquiry: ${input["1421c4bd"]}\nBudget: ${input["640ba272"]}\nMessage: ${input["0eb02fb5"]}`,
            },
          });
        },
      );
    }
  },
);
