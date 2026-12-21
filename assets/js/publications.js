/**
 * Interactive Publications filtering, search, summary expanders, and BibTeX citation modal.
 */

const BIBTEX_ENTRIES = {
  'tejaswi2022leaky': `@inproceedings{tejaswi2022leaky,
  title     = {Leaky Kits: The Increased Risk of Data Exposure from Phishing Kits},
  author    = {Tejaswi, Bhaskar and Samarasinghe, Nayanamana and Pourali, Sajjad and Mannan, Mohammad and Youssef, Amr},
  booktitle = {APWG Symposium on Electronic Crime Research (eCrime)},
  year      = {2022}
}`,
  'pourali2022thirdeye': `@inproceedings{pourali2022thirdeye,
  title     = {Hidden in Plain Sight: Exploring Encrypted Channels in Android Apps},
  author    = {Pourali, Sajjad and Samarasinghe, Nayanamana and Mannan, Mohammad},
  booktitle = {Proceedings of the 2022 ACM SIGSAC Conference on Computer and Communications Security (CCS '22)},
  pages     = {2451--2465},
  year      = {2022},
  doi       = {10.1145/3548606.3560665}
}`,
  'samarasinghe2022religious': `@inproceedings{samarasinghe2022religious,
  title     = {No Salvation from Trackers: Privacy Analysis of Religious Websites and Mobile Apps},
  author    = {Samarasinghe, Nayanamana and Kapoor, Pranay and Mannan, Mohammad and Youssef, Amr},
  booktitle = {International Workshop on Data Privacy Management (DPM), co-located with ESORICS},
  year      = {2022}
}`,
  'yu2022hospitals': `@inproceedings{yu2022hospitals,
  title     = {Got Sick and Tracked: Privacy Analysis of Hospital Websites},
  author    = {Yu, Xiufen and Samarasinghe, Nayanamana and Mannan, Mohammad and Youssef, Amr},
  booktitle = {International Workshop on Traffic Measurements for Cybersecurity (WTMC), co-located with IEEE EuroS\\&P},
  pages     = {278--286},
  year      = {2022}
}`,
  'samarasinghe2022govt': `@inproceedings{samarasinghe2022govt,
  title     = {Et tu, Brute? Privacy Analysis of Government Websites and Mobile Apps},
  author    = {Samarasinghe, Nayanamana and Adhikari, Aashish and Mannan, Mohammad and Youssef, Amr},
  booktitle = {Proceedings of the ACM Web Conference 2022 (WWW '22)},
  pages     = {564--575},
  year      = {2022},
  doi       = {10.1145/3485447.3512223}
}`,
  'samarasinghe2021cloaking': `@article{samarasinghe2021cloaking,
  title     = {On Cloaking Behaviors of Malicious Websites},
  author    = {Samarasinghe, Nayanamana and Mannan, Mohammad},
  journal   = {Computers \\& Security},
  volume    = {101},
  pages     = {102114},
  year      = {2021},
  publisher = {Elsevier}
}`,
  'samarasinghe2019global': `@article{samarasinghe2019global,
  title     = {Towards a Global Perspective on Web Tracking},
  author    = {Samarasinghe, Nayanamana and Mannan, Mohammad},
  journal   = {Computers \\& Security},
  volume    = {87},
  pages     = {101569},
  year      = {2019},
  publisher = {Elsevier}
}`,
  'samarasinghe2019tls': `@article{samarasinghe2019tls,
  title     = {Another Look at TLS Ecosystems in Networked Devices vs. Web Servers},
  author    = {Samarasinghe, Nayanamana and Mannan, Mohammad},
  journal   = {Computers \\& Security},
  volume    = {80},
  pages     = {1--13},
  year      = {2019},
  publisher = {Elsevier}
}`,
  'samarasinghe2017tls': `@inproceedings{samarasinghe2017tls,
  title     = {Short Paper: TLS Ecosystems in Networked Devices vs. Web Servers},
  author    = {Samarasinghe, Nayanamana and Mannan, Mohammad},
  booktitle = {Financial Cryptography and Data Security (FC '17)},
  pages     = {533--541},
  year      = {2017}
}`,
  'samarasinghe2005domain': `@inproceedings{samarasinghe2005domain,
  title     = {Generating a Domain Model from a Use Case Model},
  author    = {Samarasinghe, Nayanamana and Som{\\'e}, St{\\'e}phane},
  booktitle = {International Conference on Intelligent and Adaptive Systems and Software Engineering (IASSE)},
  year      = {2005}
}`,
  'samarasinghe2022thesis': `@phdthesis{samarasinghe2022thesis,
  title     = {Measuring for Privacy: From Tracking to Cloaking},
  author    = {Samarasinghe, Nayanamana},
  school    = {Concordia University},
  address   = {Montreal, QC, Canada},
  month     = {September},
  year      = {2022}
}`,
  'samarasinghe2005thesis': `@mastersthesis{samarasinghe2005thesis,
  title     = {Supporting Instances in Use Cases},
  author    = {Samarasinghe, Nayanamana},
  school    = {University of Ottawa},
  address   = {Ottawa, ON, Canada},
  year      = {2005}
}`
};

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('pub-search');
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const yearSelect = document.getElementById('pub-year');
  const pubCards = document.querySelectorAll('[data-pub-card]');
  const countEl = document.getElementById('pub-count');
  const emptyEl = document.getElementById('pub-empty');
  const resetBtn = document.getElementById('pub-reset');

  let activeFilter = 'all';

  const applyFilters = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const year = yearSelect?.value || 'all';
    let visible = 0;

    pubCards.forEach(card => {
      const types = (card.getAttribute('data-type') || '').toLowerCase();
      const topics = (card.getAttribute('data-topic') || '').toLowerCase();
      const cardYear = card.getAttribute('data-year') || '';
      const text = card.textContent.toLowerCase();

      const matchesFilter = activeFilter === 'all' || types.includes(activeFilter) || topics.includes(activeFilter);
      const matchesYear = year === 'all' || cardYear === year;
      const matchesQuery = !query || text.includes(query);

      const show = matchesFilter && matchesYear && matchesQuery;
      card.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${pubCards.length} publication${pubCards.length === 1 ? '' : 's'}`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', visible > 0);
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter-btn') || 'all';
      filterBtns.forEach(b => {
        const isActive = b === btn;
        b.setAttribute('aria-pressed', String(isActive));
        b.className = isActive
          ? 'px-3.5 py-1.5 rounded-full text-sm font-medium bg-blue-700 text-white dark:bg-blue-600 shadow-sm transition'
          : 'px-3.5 py-1.5 rounded-full text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition';
      });
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', applyFilters);
  yearSelect?.addEventListener('change', applyFilters);

  resetBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    if (yearSelect) yearSelect.value = 'all';
    const allBtn = document.querySelector('[data-filter-btn="all"]');
    allBtn?.click();
  });

  // Expandable key findings / abstract panels
  document.querySelectorAll('[data-toggle-details]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-details');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const label = btn.querySelector('[data-toggle-label]');
      const icon = btn.querySelector('svg');
      if (label) label.textContent = isOpen ? 'Hide highlights' : 'Key findings';
      if (icon) icon.classList.toggle('rotate-180', isOpen);
    });
  });

  // BibTeX modal logic
  const modal = document.getElementById('bibtex-modal');
  const modalTitle = document.getElementById('bibtex-title');
  const modalCode = document.getElementById('bibtex-code');
  const modalClose = document.getElementById('bibtex-close');
  const modalCopy = document.getElementById('bibtex-copy');
  const modalBackdrop = document.getElementById('bibtex-backdrop');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  document.querySelectorAll('[data-cite-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-cite-key');
      const entry = key ? BIBTEX_ENTRIES[key] : null;
      if (!entry || !modal || !modalCode) return;
      modalCode.textContent = entry;
      if (modalTitle) {
        modalTitle.textContent = btn.getAttribute('data-cite-title') || 'BibTeX Citation';
      }
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);

  modalCopy?.addEventListener('click', async () => {
    const text = modalCode?.textContent || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      window.showToast('BibTeX citation copied to clipboard.');
    } catch {
      window.showToast('Unable to copy BibTeX.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  applyFilters();
});