const leads = [
  {
    company: 'NovaWear Imports',
    industry: 'Garments',
    region: 'Europe',
    type: 'Buyer',
    volume: '100,000 pcs/quarter',
    verification: 'Entity, customs, and banking checks passed'
  },
  {
    company: 'Atlas Protein Foods',
    industry: 'Food',
    region: 'Middle East',
    type: 'Buyer',
    volume: '2,200 tons/year',
    verification: 'Cold-chain license and import permit verified'
  },
  {
    company: 'GraniteCore Exports',
    industry: 'Granite',
    region: 'North America',
    type: 'Supplier',
    volume: '360 containers/year',
    verification: 'Factory audit and shipping compliance approved'
  },
  {
    company: 'GreenSpan Agro',
    industry: 'Agri',
    region: 'Africa',
    type: 'Supplier',
    volume: '1,500 tons/season',
    verification: 'Origin certificates and lab reports validated'
  },
  {
    company: 'SilkRoute Apparel Hub',
    industry: 'Garments',
    region: 'Asia',
    type: 'Supplier',
    volume: '80,000 pcs/month',
    verification: 'Social compliance and quality sampling passed'
  },
  {
    company: 'Nordic Grain Link',
    industry: 'Food',
    region: 'Europe',
    type: 'Buyer',
    volume: '3,000 tons/year',
    verification: 'Food safety certifications re-checked quarterly'
  }
];

const leadGrid = document.querySelector('#leadGrid');
const industryFilter = document.querySelector('#industryFilter');
const regionFilter = document.querySelector('#regionFilter');
const billingDialog = document.querySelector('#billingDialog');
const billingForm = document.querySelector('#billingForm');
const toast = document.querySelector('#toast');
const billingButtons = [document.querySelector('#openBilling'), document.querySelector('#openBilling2')];

const renderLeads = () => {
  const industry = industryFilter.value;
  const region = regionFilter.value;

  const filtered = leads.filter((lead) => {
    const industryMatch = industry === 'all' || lead.industry === industry;
    const regionMatch = region === 'all' || lead.region === region;
    return industryMatch && regionMatch;
  });

  leadGrid.innerHTML = filtered
    .map(
      (lead) => `
        <article class="card lead-card">
          <div>
            <h3>${lead.company}</h3>
            <div class="lead-tags">
              <span class="tag">${lead.industry}</span>
              <span class="tag">${lead.type}</span>
              <span class="tag">${lead.region}</span>
            </div>
          </div>
          <p><strong>Trade Capacity:</strong> ${lead.volume}</p>
          <p class="verification-badge">✔ ${lead.verification}</p>
        </article>
      `
    )
    .join('');
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 2800);
};

industryFilter.addEventListener('change', renderLeads);
regionFilter.addEventListener('change', renderLeads);

billingButtons.forEach((button) => {
  button.addEventListener('click', () => billingDialog.showModal());
});

document.querySelector('#exploreLeads').addEventListener('click', () => {
  document.querySelector('#marketplace').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('#scrollHow').addEventListener('click', () => {
  document.querySelector('#verification').scrollIntoView({ behavior: 'smooth' });
});

billingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!billingForm.checkValidity()) {
    showToast('Please complete all required fields.');
    return;
  }

  billingDialog.close();
  billingForm.reset();
  showToast('Thanks! Your onboarding details were captured for secure checkout.');
});

renderLeads();
