/* global GM */
// Supplier form, shared by suppliers.js and supplier.js
GM.supplierForm = (s) => GM.html`<div class="form-grid">
  <div class="field full"><label for="s-name">Name</label><input class="input" id="s-name" name="name" value="${s.name || ''}" required></div>
  <div class="field"><label for="s-cp">Contact person</label><input class="input" id="s-cp" name="contactPerson" value="${s.contactPerson || ''}"></div>
  <div class="field"><label for="s-ph">Phone</label><input class="input" id="s-ph" name="phone" value="${s.phone || ''}" inputmode="tel"></div>
  <div class="field"><label for="s-em">Email</label><input class="input" id="s-em" name="email" type="email" value="${s.email || ''}"></div>
  <div class="field"><label for="s-ad">Address</label><input class="input" id="s-ad" name="address" value="${s.address || ''}"></div>
  <div class="field"><label for="s-lt">Lead time</label><div class="input-group"><input class="input" id="s-lt" name="leadTimeDays" type="number" min="1" step="1" value="${s.leadTimeDays ?? 2}" required><span class="addon">days</span></div><span class="hint">Days from order to delivery</span></div>
  <div class="field"><label for="s-pt">Payment terms</label><div class="input-group"><input class="input" id="s-pt" name="paymentTermsDays" type="number" min="0" step="1" value="${s.paymentTermsDays ?? 15}" required><span class="addon">days</span></div><span class="hint">Days after delivery that payment is due</span></div>
</div>`;
GM.readSupplierForm = (f) => ({
  name: f.name.value, contactPerson: f.contactPerson.value, phone: f.phone.value, email: f.email.value, address: f.address.value,
  leadTimeDays: Number(f.leadTimeDays.value), paymentTermsDays: Number(f.paymentTermsDays.value),
});
