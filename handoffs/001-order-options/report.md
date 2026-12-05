# Order-ahead form backend options

Pages checked on 2026-12-05 (all figures below come from each provider's own pages on that date).

## Comparison

| Service | Free submissions per month | Credit card needed | Spam protection offered | Provider page |
|---|---|---|---|---|
| Web3Forms | 250 ("250 submissions/month free, forever") | No ("No credit card required") | Honeypot field (`botcheck`), advanced spam filtering, hCaptcha on the free plan | [Pricing](https://web3forms.com/pricing) and [home page](https://web3forms.com/), checked 2026-12-05 |
| FormSubmit | Unlimited ("unlimited submissions from unlimited forms"); no cap stated | No (no registration, and the page mentions no payment at all) | reCAPTCHA on by default, `_honey` honeypot field, `_blacklist` keyword filter | [Documentation](https://formsubmit.co/documentation) and [home page](https://formsubmit.co/), checked 2026-12-05 |
| FormBold | 250 ("250 Submissions / Month") | No ("No credit card needed") | Advanced spam filter and reCAPTCHA integration on the free plan | [Pricing](https://formbold.com/pricing) and [home page](https://formbold.com/), checked 2026-12-05 |

Left out: Formspree's free plan is 50 submissions a month ([plans](https://formspree.io/plans), checked 2026-12-05), below the 60 needed.

## Recommendation

Use Web3Forms. It covers 60 orders a month four times over, says outright that no credit card is required, and has a honeypot plus hCaptcha on the free plan, so spam stays low without adding a visible puzzle to every order. The only setup is verifying the bakery's email address to get an access key, which is safe to put in the page's HTML.

## Form snippet

```html
<form action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_FORM_ID">
  <input type="hidden" name="subject" value="New order-ahead request">
  <!-- Honeypot spam protection: people never see or fill this -->
  <input type="checkbox" name="botcheck" style="display: none;" tabindex="-1" autocomplete="off">

  <p>
    <label for="name">Name</label>
    <input type="text" id="name" name="name" required>
  </p>
  <p>
    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>
  </p>
  <p>
    <label for="phone">Phone</label>
    <input type="tel" id="phone" name="phone">
  </p>
  <p>
    <label for="pickup">Pickup date</label>
    <input type="date" id="pickup" name="pickup_date">
  </p>
  <p>
    <label for="order">Your order</label>
    <textarea id="order" name="order" rows="5" required></textarea>
  </p>
  <button type="submit">Send order</button>
</form>
```

`YOUR_FORM_ID` is the Web3Forms access key.

## Setup steps for the owner

1. Go to web3forms.com, enter the bakery's order email address, and click the link in the verification email.
2. Copy the access key that Web3Forms emails you.
3. In the order page, replace `YOUR_FORM_ID` in the form with that key.
4. Publish the page, send one test order, and check it arrives in the inbox (and not in spam).
5. If orders land in spam, mark one as not spam and add the Web3Forms sender to your contacts.
