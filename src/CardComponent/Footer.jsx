export default function Footer({ f1 }) {
    return <>
        <footer class="footer">
            <div class="footer-top">

                <div class="footer-logo">
                    <img src={f1} alt="KFC" />
                </div>

                <div class="footer-col">
                    <h4>Legal</h4>
                    <ul>
                        <li>Terms and Conditions</li>
                        <li>Privacy Center</li>
                        <li>Disclaimer</li>
                        <li>Caution Notice</li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>KFC India</h4>
                    <ul>
                        <li>About KFC</li>
                        <li>KFC Care</li>
                        <li>Careers</li>
                        <li>Our Golden Past</li>
                        <li>Responsible Disclosure</li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>KFC Food</h4>
                    <ul>
                        <li>Menu</li>
                        <li>Order Lookup</li>
                        <li>Gift Card</li>
                        <li>Nutrition & Allergen</li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li>Get Help</li>
                        <li>Contact Us</li>
                        <li>KFC Feedback</li>
                        <li>Privacy Center</li>
                    </ul>
                </div>

                <div class="footer-col footer-right">
                    <div class="find-kfc">
                        📍 <span>Find A KFC</span>
                    </div>

                    <div class="store-buttons">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill" alt="Google Play" />
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill" alt="App Store" />
                    </div>
                </div>

            </div>

            <div class="footer-bottom">
                <p>
                    Copyright © KFC Corporation 2025 All rights reserved
                    build pwa-2504-0-9_53cdc423
                </p>

                <div class="social-icons">
                    <span>
                        <i class="bi bi-instagram"></i>
                    </span>
                    <span>
                        <i class="bi bi-facebook"></i>
                    </span>
                    <span>
                        <i class="bi bi-twitter"></i>
                    </span>
                </div>
            </div>
        </footer>

    </>
}