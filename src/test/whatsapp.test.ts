import { describe, expect, it } from "vitest";
import { CAKES } from "@/data/shop";
import { CUSTOM_CAKE_MESSAGE, cakeOrderLink, cakeOrderMessage, whatsappLink } from "@/lib/whatsapp";

function messageOf(link: string): string {
  return new URL(link).searchParams.get("text") ?? "";
}

describe("WhatsApp ordering", () => {
  it("prepares the order message with the cake name and price", () => {
    expect(cakeOrderMessage("Chocolate Truffle Cake", 699)).toBe(
      "Hi! I would like to order the Chocolate Truffle Cake priced at ₹699. Please share the details.",
    );
  });

  it("opens the shop's WhatsApp number with the message encoded", () => {
    const link = cakeOrderLink("Chocolate Truffle Cake", 699);
    expect(link.startsWith("https://wa.me/918260850692?text=")).toBe(true);
    expect(link).not.toContain(" ");
    expect(messageOf(link)).toBe(cakeOrderMessage("Chocolate Truffle Cake", 699));
  });

  it("gives every cake its own message", () => {
    const messages = CAKES.map((cake) => messageOf(cakeOrderLink(cake.name, cake.price)));
    expect(new Set(messages).size).toBe(CAKES.length);
    for (const [index, cake] of CAKES.entries()) {
      expect(messages[index]).toContain(cake.name);
      expect(messages[index]).toContain(`₹${cake.price.toLocaleString("en-IN")}`);
    }
  });

  it("uses the custom cake message", () => {
    expect(messageOf(whatsappLink(CUSTOM_CAKE_MESSAGE))).toBe(
      "Hi! I am interested in ordering a customised cake. Please share the available options.",
    );
  });
});
