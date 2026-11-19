---
title: Human Genetic Variation
description: Origins, detection, and population patterns of genetic variants
author: Aakrosh Ratan
affiliation: "Department of Genome Sciences, University of Virginia"
course: BIMS 6000
date: November 19, 2024
googleFont: "Nunito:wght@300;400;600;700"
disclosure: ""
---

## Learning Objectives

- Explain how genetic variants arise in human populations
- Understand the types of genetic variants and how we identify them using sequencing assays
- Discuss the patterns of genetic variation in humans and their implications
- Introduce how such patterns influence disease risk, pathology, and treatment

---

## Disclosure

Several figures in this deck were generated using code with AI assistance (Claude, Anthropic). All content was reviewed by the instructor.

---

# Part 1: How Variants Arise

Every heritable disease and evolutionary adaptation traces back to a change in DNA sequence. Where do these changes come from, and what determines how many any one person carries?

---

<!-- .slide: style="font-size:0.85em" -->
## Mutations: Damaging Mutagens

<img src="images/mutations_damaging.svg" class="r-stretch">
<small style="display:block; color:#aaa; margin-top:0.4em;">Exogenous damage (UV, alkylating agents, ionizing radiation) alters base chemistry → misreads during replication → permanent mutations in daughter cells</small>

Note: Mutations can arise because a mutagen has reacted with the parent DNA, causing a structural change that affects the base-pairing capability of the altered nucleotide. For example, UV radiation can cause dimerization of adjacent pyrimidine bases (C, T). Usually this alteration affects only one strand of the parent double helix, so only one of the daughter molecules carries the mutation, but two of the granddaughter molecules produced during the next round of replication will have it.

---

<!-- .slide: style="font-size:0.85em" -->
## Mutations: Errors in DNA Replication

<img src="images/mutations_replication.svg" class="r-stretch">
<small style="display:block;">Genomes, 2nd edition</small>
<small style="display:block; color:#aaa; margin-top:0.4em;">Replication fidelity after proofreading yields ~1–2 de novo mutations per diploid cell division — compounding over a lifetime of cell divisions</small>

Note: Some mutations are spontaneous errors in replication that evade the proofreading function of the DNA polymerases that synthesize new polynucleotides at the replication fork.

---

<!-- .slide: style="font-size:0.85em" -->
## De Novo Mutations

<img src="images/denovo_concept.svg" class="r-stretch">

Note: Germline mutations arise in the cells that give rise to sperm or eggs. Because only these mutations can be transmitted to the next generation, they are the ones that matter for heritable disease and population genetics. The key insight is that more cell divisions = more chances for errors = more de novo mutations. This is why the number of germline cell divisions in a parent's lifetime directly predicts the de novo mutation count in their offspring.

---

<!-- .slide: style="font-size:0.85em" -->
## De Novo Mutations: Paternal Age Effect

<img src="images/denovo_paternal_age.svg" class="r-stretch">
<small style="display:block;">Kong et al. 2012 · DOI: 10.1038/nature11396</small>
<small style="display:block; color:#aaa; margin-top:0.4em;">Sperm cells divide ~23 times/year from puberty (~190 divisions by age 20, ~650 by age 40); oocyte divisions end before birth — explaining the 3:1 paternal bias in de novo mutations</small>

Note: Germ cells that differentiate into gametes are not post-mitotic. The sperm produced by a 20-year-old male has gone through ~190 cell divisions (mitoses), and this number increases to ~650 by the age of 40 years. In contrast, oocytes complete their mitotic divisions before birth and are arrested in meiotic prophase I; the pool does not expand postnatally. These sex-specific differences in germline biology likely explain the 3:1 excess of paternally derived DNMs observed in the progeny. However, maternal and paternal DNMs both increase in number with parental age.

---

<!-- .slide: style="font-size:0.85em" -->
## De Novo Mutations: Maternal Patterns

<img src="images/denovo_maternal.svg" class="r-stretch">

Note: Approximately 20% of de novo mutations arise from the mother, with the remaining ~80% from the father. Maternal de novos are not randomly distributed — specific megabase-scale regions on chromosomes 8, 9, and 16 are 2–3x enriched. These regions show elevated double-strand break incidence during oocyte aging, which is the proposed mechanism for maternal DNMs at these hotspots (Goldmann et al. 2018, Nat Genet). Assignment of whether a de novo mutation is paternal or maternal is done using phasing of the trio.

---

<!-- .slide: style="font-size:0.85em" -->
## De Novo Mutations and Disease

<img src="images/denovo_disease.svg" class="r-stretch">
<small style="display:block; color:#aaa; margin-top:0.4em;">De novos are more deleterious on average (less time under selection); disorders with large mutational targets — many genes causing the same phenotype — are relatively common despite low per-gene mutation rates</small>

Note: De novo mutations are on average more deleterious because they have been subjected to less stringent evolutionary selection. Disorders caused by particular mutations in single genes are rare due to the low probability of such a mutational event. By contrast, disorders caused by mutations in a large number of genes (large mutational target) are relatively common. DNMs can play a major part in common diseases such as intellectual disability, autism, and schizophrenia, which are all associated with reduced fitness.

---

# Part 2: Detecting Genetic Variants

Variants must be read from real genomes. This part covers how sequencing technology converts DNA into variant calls — and the systematic limits on what we can and cannot see.

---

<!-- .slide: style="font-size:0.85em" -->
## Shotgun Sequencing

<img src="images/shotgun_sequencing.svg" class="r-stretch">

Note: Rather than sequencing a genome end-to-end — which is impossible with current technology — we fragment the DNA into millions of small pieces and sequence each piece independently. The fragments are then aligned back to a reference genome to identify where each read came from and what variants it carries. The term "shotgun" comes from blasting a target into fragments. Coverage depth — how many reads cover each position — determines our ability to confidently call variants.

---

<!-- .slide: style="font-size:0.70em" -->
## Sequencing Technologies: Short-Read vs Long-Read

|  | Short Read | Long Read |
|---|---|---|
| Read length | 150–300 bp | 10–100 kbp (>1 Mb with ONT ultra-long) |
| Accuracy | >99.9% | >99.9% HiFi (Q30+) / ≥99% ONT R10.4.1 |
| Cost per Gb | $2–$5 (NovaSeq X) | $6–$43 (PromethION) |
| Repeat regions | Fails | Excellent |
| Phasing | ~300–500 bp (read-backed); Mb-scale (statistical) | Excellent (>1 Mb read-backed) |

Note: Some new platforms, like the Ultima Genomics UG 100, aim to reduce the cost of a human genome to around $100 or less.

---

<!-- .slide: style="font-size:0.85em" -->
## Reference Genome

- An assembled genome, representative of a species
- Typically does not represent all bases from an individual
- Typically haploid
- Establishes a **common coordinate system**
- Reduces complexity of pairwise comparisons

Maintained by the Genome Reference Consortium (GRC): human, mouse, zebrafish, chicken

Note: Changing coordinate systems can be tedious, but you should get good at it, understanding the caveats.

---

<!-- .slide: style="font-size:0.85em" -->
## Pangenome

<img src="images/pangenome.svg" class="r-stretch">

Note: Because humans are genetically diverse, a reference genome made from just a handful of individuals doesn't capture the full extent of genomic variation across human populations. Researchers recently created a first draft of a human pangenome that makes for a better reference and can help detect more genetic variants from people all over the world. The Human Pangenome Reference Consortium published a 47-assembly draft in 2023 (Liao et al., Nature, DOI: 10.1038/s41586-023-05896-x), adding 119 Mb of polymorphic sequence vs. GRCh38 and doubling SV detection per haplotype. From our research: We introduced Giraffe, a pangenome mapper that aligns short reads to a graph encoding 5,202 diverse human genomes, recovering variants missed by single-reference alignment. (PMID: 34914532, Science 2021)

---

<!-- .slide: style="font-size:0.85em" -->
## Types of Genetic Variants

Reference is a **haploid** representation of the DNA sequence of the species

<img src="images/variant_types.svg" class="r-stretch">

Note: What is the difference between a SNV and a SNP? A SNV (single-nucleotide variant) is any single-base change; a SNP (single-nucleotide polymorphism) is one found at >1% frequency in a population. Balanced and unbalanced translocations are both possible structural variants.

---

<!-- .slide: style="font-size:0.75em" -->
## Properties of Genetic Variants

| | SNPs | Small Indels | Structural Variants |
|---|---|---|---|
| Size | 1 bp | 1–100 bp | 100 bp – 1 Mb+ |
| Frequency | ~3.5–4 million/genome | ~300 K/genome | ~20,000–30,000/genome (long-read) |
| Detection difficulty | Easy | Medium | Hard |

- SNPs are mostly neutral
- Indels are more likely to affect protein function (frameshift)
- SVs are rare but can disrupt multiple genes or regulatory regions

Note: This lecture focuses on germline variation; cancer genomics extends the same tools to somatic variants. Indel detection in short-read data remains more error-prone than SNP calling because reads must span the variant and aligners tend to introduce artifacts at the edges of gaps. We developed a tool specifically for this problem in NGS data (PMID: 25879703, BMC Bioinformatics 2015).

---

<!-- .slide: style="font-size:0.85em" -->
## Identifying Variants: Whole-Chromosome Sequencing

<img src="images/whole_chrom_seq.svg" class="r-stretch">

Note: If we could sequence complete chromosomes accurately, variant calling would be straightforward — align each sample to the reference and find mismatches. In reality we can never sequence whole chromosomes directly; we always work with short fragments. But the toy example shows the conceptual simplicity: align, compare, call.

---

<!-- .slide: style="font-size:0.85em" -->
## Identifying Variants: Short Reads

<img src="images/short_reads_pileup.svg" class="r-stretch">

Note: In practice we only sequence small fragments and must align them back to a reference. Multiple reads cover each position — at 30× coverage each base is sequenced ~30 times on average, reducing the probability of missing a true variant due to sampling. WGS typically uses 30–40×; WES uses 80–100× to compensate for uneven capture. What information is lost with short reads? Phase information — we cannot determine which variants are on the same chromosome.

---

<!-- .slide: style="font-size:0.85em" -->
## Challenges: Repeats and Sequencing Errors

<img src="images/repeats_errors.svg" class="r-stretch">

Note: About 50% of the human genome consists of repetitive sequences — transposable elements, satellite repeats, segmental duplications. When you try to map a 150 bp read back to the genome and that exact sequence appears in hundreds of places, the aligner cannot determine where the read came from. These reads are discarded or given low mapping quality scores, creating systematic gaps in variant calls. Sequencing errors (rate ~0.1–0.5%) compound this by generating false variants; the solution is requiring multiple independent reads to support a call — a single-read variant is likely an error, while a variant in 10 of 30 reads is likely real. The medically important point: the difficult 8.5% of the genome is enriched for disease-relevant structural variants and dosage-sensitive genes.

---

<!-- .slide: style="font-size:0.85em" -->
## Challenges: Breakpoints

<img src="images/breakpoints.svg" class="r-stretch">

Note: Short reads cannot span structural variant breakpoints. A structural variant breakpoint is the exact genomic coordinate where the rearrangement occurs. If a deletion removes a 10 kb segment, the breakpoint is at the edges of that gap. A 150 bp short read simply cannot span a 10 kb deletion — it either maps correctly on one side or fails to map entirely. What we observe is a pile-up of soft-clipped reads (reads that partially align, shown in orange) at the edges, and a region with no spanning coverage. This is why SV detection from short reads requires inferential approaches rather than direct observation of the variant sequence.

---

<!-- .slide: style="font-size:0.85em" -->
## Paired-End Sequencing

The **expected distribution of insert length** allows improvements in mapping — discordant pairs signal structural variants

<img src="images/paired_end.svg" class="r-stretch">
<small style="display:block;">Source: Illumina</small>

Note: Paired-end sequencing sequences both ends of a DNA fragment whose total length is known from the library preparation. The two reads are from opposite strands, pointing inward, with an expected insert size of around 300–500 bp. If we see a pair where the reads are separated by 10 kb rather than 500 bp in the reference alignment, that signals a deletion in the sample. If the reads are in the same orientation rather than opposing, that signals an inversion. This paired information dramatically improves our ability to detect SVs from short reads, even without directly sequencing the breakpoint.

---

<!-- .slide: style="font-size:0.85em" -->
## SV Detection: Multiple Signals

<img src="images/sv_signals.svg" class="r-stretch">

Note: Split reads — reads spanning the breakpoint; Discordant pairs — pairs with unexpected orientation or insert size; Read depth — coverage drops (deletion) or increases (duplication); Local assembly — de novo assembly around the breakpoint. From our research: SVXplorer uses a three-tier approach combining discordant paired-end clusters to resolve complex SVs with 3 breakpoints (e.g., copy-paste and cut-paste events) that single-tier callers routinely miss. (PMID: 32182236, PLoS Comput Biol 2020)

---

<!-- .slide: style="font-size:0.68em" -->
## What We Can and Cannot Detect

| Variant type | Size range | Best detection | What we miss | Why it matters |
|---|---|---|---|---|
| SNPs | 1 bp | Short-read | SNPs in problematic regions | Enriched for SVs, clinically relevant genes |
| Small indels | 1–100 bp | Short-read | Complex indels in repeats | ~20% of pathogenic variants |
| Medium SVs | 100 bp–10 kb | Short-read (PE) | SVs in segmental dups | Gene disruption, dosage effects |
| Large SVs | >10 kb | Long-read | Balanced rearrangements | ~5–10% of developmental disorders |
| Mobile elements | ~300 bp (Alu), ~6 kb (L1) | Specialized tools | Most polymorphic insertions | Regulatory effects, evolutionary insights |

Detection method limitations shape what we know about human variation

Note: Ascertainment bias: our catalogs of human variation reflect detection technology. Reference bias: variants different from reference are harder to detect. GWAS uses array data (finds common variants); clinical sequencing uses short reads (may miss SVs); comprehensive analysis requires multiple technologies.

---

# Part 3: Patterns of Human Variation

With sequencing tools in hand — what does the landscape of genetic variation actually look like across human populations?

---

<!-- .slide: style="font-size:0.85em" -->
## 1000 Genomes Project: 2,504 Genomes, 26 Populations

<img src="images/1000g_map.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">1000 Genomes Project · PMC4750478</small>

Note: The 1000 Genomes Project ran from 2008 to 2015 and produced the first comprehensive catalog of human variation at population scale — over 88 million variants across five continental ancestry groups. This dataset underpins population allele frequency databases like gnomAD that we use daily in clinical variant interpretation. Regarding PCA: if you project all 2,504 individuals onto their first two principal components of genetic variation, you recover the geographic structure almost perfectly, with African populations showing the most spread reflecting their greater diversity. GWAS studies include top PCs as covariates because if cases happen to be more European and controls more African, you'll find thousands of spurious associations driven by ancestry rather than disease.

---

<!-- .slide: style="font-size:0.85em" -->
## A Typical Human Genome

- **4.1–5.0 million sites** differ from the reference
- SNPs and small indels dominate by **count** (>99.9% of variant sites)
- Structural variants are fewer (≈2,100–2,500) but affect more **bases** (≈20 Mb total)

<small style="display:block;">PMC4750478</small>

Note: The SV breakdown: ~1,000 large deletions, ~160 copy-number variants, ~915 Alu insertions, ~128 L1 insertions, ~51 SVA insertions (SINE-VNTR-Alus, hominid-specific retrotransposons), ~4 NUMTs (mitochondrial DNA fragments inserted into nuclear DNA), and ~10 inversions. Alu elements need L1 reverse transcriptase to retrotranspose. Despite representing only 0.1% of variant sites, SVs account for a disproportionate share of affected sequence because each spans a large genomic region. This distinction — count versus base-pairs affected — matters when students later learn that SVs underlie a substantial fraction of developmental disease even though they are individually rare.

---

<!-- .slide: style="font-size:0.85em" -->
## Variant Sites per Genome

We show the number of variant sites in a single individual — SNPs (most common), indels, and structural variants stacked by frequency class

<img src="images/variant_sites.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">PMC4750478</small>

Note: Each vertical bar in this figure is one person from the 1000G cohort. The colors distinguish variants by frequency class: variants that are common across all populations, those private to one continental group, and those private to a single individual. The key takeaway is the composition: about 3.5–4 million SNPs dominate, with the vast majority being common variants shared across populations. The rare private variants at the bottom of each bar are where most of the individually unique biology sits, including novel pathogenic variants.

---

<!-- .slide: style="font-size:0.85em" -->
## Human Diversity Compared to Great Apes

<div style="display:flex; gap:1.5em; justify-content:center; align-items:flex-end; margin-top:0.5em;">
  <div style="text-align:center;">
    <img src="images/apes_orangutan.jpg" style="height:200px; background:#fff; padding:4px; border-radius:4px;">
    <div style="margin-top:0.4em;"><strong>Orangutans</strong><br>9.3 million variants</div>
  </div>
  <div style="text-align:center;">
    <img src="images/apes_gorilla.jpg" style="height:200px; background:#fff; padding:4px; border-radius:4px;">
    <div style="margin-top:0.4em;"><strong>Gorillas</strong><br>6.5 million variants</div>
  </div>
  <div style="text-align:center;">
    <img src="images/apes_chimp.jpg" style="height:200px; background:#fff; padding:4px; border-radius:4px;">
    <div style="margin-top:0.4em;"><strong>Chimpanzees</strong><br>5.7 million variants</div>
  </div>
</div>

As a species, humans have **relatively lower genetic diversity** than our closest relatives

<small style="display:block;">Prado-Martinez et al. 2013 · PMID: 23823723</small>

Note: This comparison is striking and counterintuitive. Humans have billions of people; chimpanzees and gorillas number in the thousands to tens of thousands. Yet those small great ape populations carry more genetic diversity than all of humanity combined. The reason is effective population size: for most of modern human evolutionary history, the actual number of individuals contributing to reproduction — the Ne — was about 10,000. Great apes, by contrast, maintained more stable long-term populations. We published the orangutan genome in 2011 and found exactly this: despite census population sizes smaller than humans, orang-utans show nucleotide diversity 3–4× higher than humans, reflecting long-term demographic stability in Borneo and Sumatra. (PMID: 21270892, Nature 2011)

---

<!-- .slide: style="font-size:0.85em" -->
## Variants per Genome Across Populations

African populations carry the most variants, and contain more alleles private to the continent, suggesting a larger effective population size

<img src="images/variants_per_genome.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">1000 Genomes Project · PMC4750478</small>

Note: Each time a small founding group left Africa, it carried only a subset of the source population's variation, and drift in those small groups further reduced diversity. The result is a gradient: African populations are richest in rare, population-specific variants; non-African populations share a similar pool of common variants but have fewer rare ones. This has practical consequences for genomic medicine: rare pathogenic variants are more likely to be population-specific, so a variant database built on European samples will be incomplete for African patients. The genetic data point unmistakably to Africa as the origin of human diversity — the next two slides ask whether the fossil record and evolutionary models tell the same story.

---

<!-- .slide: style="font-size:0.85em" -->
## Fossil Evidence for *H. sapiens*

<img src="images/africa_fossils.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">Source: sciencemag.org, 2017 — world's oldest <em>Homo sapiens</em> fossils found in Morocco</small>

Note: This slide provides independent confirmation of what the genetic diversity patterns already told us: modern humans originated in Africa and spread outward relatively recently. The fossils from Jebel Irhoud, Morocco — dated to ~315,000 years ago — are currently the oldest anatomically modern human remains. The terms "early modern human" and "anatomically modern human" distinguish Homo sapiens with phenotypes consistent with living humans from extinct archaic species. Use this slide to anchor the genetic evidence in physical anthropology: genetics and fossils converge on the same story.

---

<!-- .slide: style="font-size:0.85em" -->
## Serial Founder Model

<img src="images/serial_founder.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">PMID: 26354973</small>

Note: As populations migrated out of Africa, each founding event reduced genetic diversity — explaining why African populations have the greatest diversity. This is genetic drift: in small founding populations, alleles are lost by chance regardless of fitness. The serial founder model is elegant: imagine a migration as a series of sampling events. Each new population is founded by a subset of the previous population, and rare alleles have a high probability of being absent from that small founding group. This process repeats at each migration step, creating a cascade of diversity loss that tracks geographic distance from Africa. Empirical support: heterozygosity measured in globally distributed populations correlates negatively with geographic distance from sub-Saharan Africa, consistent with this model. The Khoisan and Biaka Pygmies sit closest to the root of the human phylogenetic tree and retain the greatest diversity. From our research: We sequenced the first complete Khoisan genomes and showed that Khoisan hunter-gatherers maintained the largest effective population size of any human group for most of modern-human history. (PMID: 20164927, Nature 2010; PMID: 25471224, Nat Commun 2014)

---

<!-- .slide: style="font-size:0.85em" -->
## Recent African Origin of Anatomically Modern Humans

<img src="images/african_origin.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">PMID: 21801023</small>

Note: Multiple independent lines of evidence converge on a recent African origin for all anatomically modern humans. Mitochondrial DNA (inherited maternally) coalesces to a single ancestor — "Mitochondrial Eve" — in Africa around 200,000 years ago. Y-chromosome phylogenies (patrilineal) show the same African root. The fossil record now places the oldest anatomically modern H. sapiens at Jebel Irhoud, Morocco, dated to ~315,000 years ago. And the genetic diversity gradients we just discussed — highest in Africa, decreasing with distance from Africa — are exactly what an African origin with subsequent out-of-Africa migration predicts. The best estimate for the main out-of-Africa dispersal is ~50,000–70,000 years ago, though some early dispersals into Arabia and South Asia may have occurred earlier.

---

<!-- .slide: style="font-size:0.72em" -->
## Archaic Introgression: We Are Not Purely *H. sapiens*

When modern humans migrated out of Africa, they encountered and interbred with archaic populations:

| Group | Introgression | Who carries it | Notable alleles |
|---|---|---|---|
| **Neanderthals** | ~1–4% | All non-Africans | HLA immune genes, skin/hair pigmentation |
| **Denisovans** | ~3–5% | Melanesians / Papuans | *EPAS1* adaptive haplotype in Tibetans |
| **Ghost archaic** | ~0.5–1.1% | All modern populations | Predates OOA split; no sequenced genome |

- Introgressed alleles are **depleted near functional regions** — purifying selection removed most deleterious archaic variants over time
- Some archaic alleles are **adaptive**: Tibetan *EPAS1* from Denisovans enables survival at altitude

Note: The Denisovans were identified from a finger bone fragment in a Siberian cave — their genome was sequenced before their morphology was fully described. The ghost archaic component is inferred statistically; no fossil genome has been recovered. Neanderthal introgression happened approximately 50,000–70,000 years ago, after the out-of-Africa migration but before the radiation to East Asia and the Americas. From our research: We detected evidence for at least one archaic admixture event in sub-Saharan Africa — strongest in Khoisan and Pygmy individuals — using an approach that requires no archaic reference genome. (PMID: 31809748, Am J Hum Genet 2019) The TRACE method (Halldórsson et al. 2026, Science, DOI: 10.1126/science.aef8874) extends this globally: ~0.5–1.1% ghost archaic ancestry is detectable in all modern human populations, suggesting the introgression predates the out-of-Africa split rather than occurring independently within Africa.

---

<!-- .slide: style="font-size:0.85em" -->
## How Common Are the Variants?

Number of variants as a function of alternative allele frequency. **Rare variants:** < 0.5% sample frequency

<img src="images/allele_freq_spectrum.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">1000 Genomes Project · PMC4750478</small>

Note: All the population history we have just discussed — the out-of-Africa bottleneck, serial founder effects, and demographic expansions — leaves a distinctive fingerprint in the allele frequency spectrum. The spectrum is one of the most informative summaries of a population's past. The x-axis is the frequency of the alternative allele — 0% means only the reference allele exists, 50% means equal frequencies of both alleles, 100% means everyone has the alternative allele. The strong excess of rare variants (the tall spike near 0%) reflects two things: first, purifying selection continuously pushes harmful variants to low frequency; second, recent population growth creates a flood of new mutations that haven't had time to drift to higher frequency. The shape of the SFS can be used to infer demographic history — bottlenecks create a deficit of intermediate-frequency variants, while balancing selection creates an excess.

---

<!-- .slide: style="font-size:0.85em" -->
## Recent Explosive Population Growth: Excess of Rare Variants

<img src="images/population_growth.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">Tennessen et al. 2012 · DOI: 10.1126/science.1217283</small>

Note: 73% of all protein-coding variants and 86% of deleterious SNVs have arisen within the last 5,000–10,000 years. Recent population growth dramatically increases the number of rare variants: each new person adds ~1–2 de novo mutations to the population, and with little time for selection to act, rare variants accumulate.

---

<!-- .slide: style="font-size:0.85em" -->
## An Average Human's Variants

- ~171,511 variants at very low frequency (<0.1%)
- ~305,052 variants at low frequency (0.1–1%)
- ~3,951,506 variants at common frequency (>1%)

<img src="images/variants_frequency.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">PMC4750478</small>

Note: These are the numbers that matter for clinical and research genomics. The ~4 million common variants are what SNP arrays genotype and what GWAS studies analyze — these are largely shared across all populations and represent old variation that entered the human gene pool long before modern population structure formed. The ~476K rare variants (below 1%) are mostly population-specific and are where individual-level pathogenic variants tend to cluster. When we filter clinical variants to MAF < 0.1%, we're focusing on those ~171K — a much more tractable number to evaluate for disease causation.

---

<!-- .slide: style="font-size:0.82em" -->
## How Is Variation Distributed Between Continents?

Most human variation is found **within** populations, not between them

|  | 60 STRs | 100 Alus | 75 L1s | 250K SNPs | Skin pigmentation |
|---|---|---|---|---|---|
| Within continents | 90% | 86% | 88% | 88% | **10%** |
| Between continents | 10% | 14% | 12% | 12% | **90%** |

- Skin pigmentation is an outlier — a target of strong local selection
- Across all marker types, ~88% of variation is **within** continental groups, ~12% **between** them

Note: This result is robust across very different types of markers — microsatellites, mobile elements, and SNPs all give the same answer. Skin pigmentation is a dramatic exception because it was under strong directional selection after humans left Africa. This sets up the formal question: how do we quantify the fraction of variation between populations? That is exactly what FST measures.

---

<!-- .slide: style="font-size:0.85em" -->
## F<sub>ST</sub>: Quantifying Population Differentiation

**F<sub>ST</sub>** formalizes what the previous slide showed: the fraction of total variation found *between* populations

$$F_{ST} = \frac{\pi_{Between} - \pi_{Within}}{\pi_{Between}}$$

- **F<sub>ST</sub> = 0** — identical allele frequencies in all populations
- **F<sub>ST</sub> = 1** — populations fixed for different alleles; no shared variation
- Human genome-wide F<sub>ST</sub> ≈ **0.12** across continental groups

Note: π_Between is the average pairwise difference between individuals from different populations; π_Within is the average pairwise difference within a population. The ~12% figure we just saw in the table is exactly what FST captures mathematically. FST can vary dramatically across the genome: most loci have FST near 0 (shared variation), but regions under strong local selection approach 1. The next slide shows specific loci with high FST values and what drove them.

---

<!-- .slide: style="font-size:0.82em" -->
## Same Variants, Different Frequencies

Most variants are shared globally — but allele frequencies vary. Extreme differences signal local adaptation.

| Variant | Trait | AFR | EUR | EAS | F<sub>ST</sub> |
|---|---|---|---|---|---|
| Neutral SNP | (none) | 14% | 16% | 15% | ~0.01 |
| LCT rs4988235 | Lactase persistence | 15% | 77% | 2% | 0.47 |
| SLC24A5 rs1426654 | Skin pigmentation | 7% | 99% | 93% | 0.65 |
| EDAR rs3827760 | Hair/tooth morphology | 0% | 0% | 70% | 0.76 |

Note: LCT rs4988235 — the derived allele allows lactase enzyme expression into adulthood; strongly selected in European and some African pastoralist populations. SLC24A5 rs1426654 — major determinant of skin pigmentation; near-fixation in Europeans and East Asians independently. EDAR rs3827760 — affects hair thickness, tooth shape, and sweat gland density; near-fixed in East Asian and Native American populations. The neutral SNP row anchors the comparison: genome-wide average F_ST across continental groups is ~0.12, so these loci are dramatic outliers.

---

<!-- .slide: style="font-size:0.85em" -->
## Population Differentiation: Selective Sweeps

<img src="images/pbs_differentiation.jpg" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">1000 Genomes Project · PMC4750478</small>

Note: Genes under strong selection include immune genes, skin pigmentation, lactose tolerance, dietary fat metabolism, and eye color. Strong selective sweeps are relatively rare — most variation is selectively neutral. The vertical axis gives the maximum obtained value of the FST-based population branch statistic (PBS), with selected genes coloured to indicate the population in which the maximum value was achieved. Variants rare (<0.5%) within the global sample but common (>5%) within a population are candidates for recent selection.

---

# Part 4: Variation and Disease

These population-level patterns — allele frequency spectra, LD, demographic history — are the foundation for connecting variants to health and disease.

---

<!-- .slide: style="font-size:0.85em" -->
## Breaking Down ~4.5 Million Variants

| Variant set | Count |
|---|---|
| Total variants different from reference | ~4–5 million |
| In protein-coding regions (CDS + UTRs) | ~40,000 |
| That change amino acid sequence | ~8,000–10,000 |
| Predicted loss-of-function | ~100–200 |
| Known pathogenic (homozygous) | ~2–3 |

**Clinical challenge:** finding the needle in the haystack

Note: I find this table useful for grounding students in the scale of the problem. We start with 4–5 million differences — that's 0.1% of the genome differing between any two people, which sounds small but is an enormous number of variants to evaluate. The progressive filtering is essentially a funnel: coding regions, then amino acid change, then predicted loss of function, then known pathogenic. Each step reduces the candidate list by roughly an order of magnitude. The clinical challenge is that at every filtering step, there are judgment calls: how stringent is the population frequency cutoff? How do we classify a missense variant? The next slide walks through a real case that illustrates this.

---

<!-- .slide: style="font-size:0.85em" -->
## Phasing: Which Variants Share a Chromosome?

<img src="images/phasing.svg" class="r-stretch">

Note: Before we walk through the clinical diagnosis case, one concept is essential: phasing. Knowing a patient's genotype — heterozygous A/G at one position and T/C at another — does not tell you which variants sit on the same chromosome copy. A sequencing read spanning both positions resolves this: if the read shows A and T, those alleles are in phase on the same chromosome. This matters clinically for compound heterozygosity: a gene can carry two loss-of-function variants and cause recessive disease only if one is on each chromosome copy. If both are on the same copy, the other copy is functional. Short reads (~150 bp) can phase variants within a few hundred bp; long reads can phase across entire genes. We will also use phasing to assign de novo mutations to parent-of-origin.

---

<!-- .slide: style="font-size:0.85em" -->
## From Sequencing to Diagnosis

**Case:** 3-year-old with developmental delay and seizures — whole exome sequencing yields ~20,000 variants

<img src="images/diagnosis_funnel.svg" class="r-stretch">

Note: Case: 3-year-old with developmental delay and seizures. Whole exome sequencing shows ~20,000 variants different from reference. Step 1 — Frequency filter: remove variants with MAF > 0.1% in population databases → ~200 variants. Severe pediatric disease variants should be rare in healthy populations. Step 2 — Functional filter: prioritize LoF and missense in disease-relevant genes → ~20 variants. Step 3 — Inheritance pattern: check parental genotypes. De novo variants have never been tested by selection in this family, making them highest priority for dominant disease. Homozygous recessive — are parents carriers? → 2–5 candidates. Step 4 — Gene–disease databases: check OMIM, ClinVar → de novo missense in SCN1A (known epilepsy gene): Dravet syndrome, caused by haploinsufficiency of the Nav1.1 sodium channel, particularly affecting GABAergic interneurons. Walk students through each filtering step slowly — this is the core of clinical genomics. The frequency filter (MAF < 0.1%) is justified because severe early-onset disease variants must be rare in healthy populations; common variants have been tested by selection over many generations. The functional filter focuses on variants most likely to disrupt protein function. Inheritance pattern is powerful: de novo variants have never been tested by selection in the context of this family, making them highest priority for dominant disease. The final step — matching to known gene-disease databases — is where genomics intersects with decades of clinical genetics literature. SCN1A mutations cause Dravet syndrome through haploinsufficiency of the Nav1.1 sodium channel, particularly affecting GABAergic interneurons in the brain. From our research: WGS identified compound heterozygous DAW1 variants (canonical splice-site + missense) in a CHD/heterotaxy proband — recessive rather than de novo inheritance. (PMID: 41727625) In parallel, WES candidates were validated via a CRISPR-Cas9 screen in Xenopus, uncovering FLNB as a new heterotaxy gene. (PMID: 41674076, HGG Advances 2026)

---

<!-- .slide: style="font-size:0.85em" -->
## A Mendelian Variant: CFTR ΔF508

<img src="images/cftr_delta508.svg" class="r-stretch">

Note: CFTR ΔF508 — deletion of phenylalanine at position 508 — explains roughly 2/3 of all CFTR disease alleles worldwide; about 90% of CF patients carry at least one copy. CF is autosomal recessive. The ΔF508 mutation causes the CFTR protein to misfold and fail to traffic to the plasma membrane, eliminating chloride channel function. The right panel contrasts this with GWAS: because OR is so large (~100), the variant is detectable even in cohorts of a few hundred. GWAS common variants have OR 1.05–1.15 and require 100,000+ individuals — a completely different scale of study.

---

<!-- .slide: style="font-size:0.85em" -->
## Most Common Diseases Are Not Mendelian

**Cystic fibrosis** — 1 gene (~2,000 known variants), recessive, nearly fully penetrant

**Type 2 diabetes** — 300–600+ loci, most raising risk less than 10% per allele, no single variant is causal

**Schizophrenia** — hundreds of common variants, each with OR 1.05–1.15

The genetic **architecture** of a disease determines what discovery strategy we need

Note: For Mendelian diseases, WES on a small number of affected individuals is sufficient. For complex traits, we need GWAS on tens to hundreds of thousands of individuals to detect the small individual effects of common variants. The "missing heritability" problem — that known GWAS loci explain only 20-30% of heritability for most complex traits — is partly explained by rare variants with moderate effects, gene-gene interactions, and gene-environment interactions.

---

<!-- .slide: style="font-size:0.85em" -->
## Genetic Architecture of Disease: A Framework

<img src="images/genetic_architecture.png" class="r-stretch">
<small style="display:block;">DOI: 10.1371/journal.pcbi.1002822</small>

Note: Upper Left — Rare, Large Effect (Mendelian diseases): CFTR, DMD. OR > 10. Discovered by family-based linkage and WES/WGS. Upper Middle — Uncommon, Moderate Effect: NOD2, APOE4. OR 2-5. Discovered by candidate gene studies and sequencing cohorts. Lower Right — Common, Small Effect: FTO, TCF7L2. OR 1.1-1.5. Discovered by GWAS. Lower Left — Rare, Small Effect: many LoF in non-essential genes. Requires N > 100,000. The missing heritability problem: for most traits, known GWAS variants explain less than 50% of heritability.

---

<!-- .slide: style="font-size:0.85em" -->
## Finding Common Variants: GWAS

Genotype millions of SNPs across thousands of people — compare allele frequencies between cases and controls

A GWAS hit is rarely the causal variant itself; it is a common SNP in **linkage disequilibrium** with the causal one — nearby variants travel together on the same haplotype across generations

Understanding LD is essential for interpreting GWAS results

Note: In a typical GWAS, you genotype 500,000–10 million SNPs on a chip (or impute from a reference panel). For each SNP, you test whether cases carry one allele more often than controls (usually a logistic regression with covariates including PCs for ancestry). A significant association (P < 5×10⁻⁸) means the SNP — or something nearby in LD — influences disease risk. Fine-mapping is then used to identify the most likely causal variant within the associated locus.

---

<!-- .slide: style="font-size:0.85em" -->
## Linkage Disequilibrium

**Non-random association of alleles at different genetic loci**

Imagine two SNPs on chromosome 1. In the population you observe:
- Haplotype **A–C**: 400 chromosomes
- Haplotype **A–G**: 100 chromosomes
- Haplotype **T–C**: 100 chromosomes
- Haplotype **T–G**: 400 chromosomes

If the SNPs were independent you'd expect equal frequencies — the imbalance means they are **in LD**: knowing allele A predicts allele C

Note: Linkage disequilibrium arises from history. When allele A first arose by mutation, it arose on a chromosome that happened to also carry allele C at the nearby locus. That chromosome — the A-C haplotype — was passed down through generations intact. Because the two loci are physically close, recombination between them is rare, so A and C stay together. The expected frequencies under independence would be: p(A) × p(C) = 0.5 × 0.5 = 0.25 for each haplotype — but we observe 0.40 for A-C and 0.40 for T-G, with only 0.10 each for the "recombinant" haplotypes A-G and T-C. This non-independence is what allows GWAS to work: by genotyping one SNP, you're effectively genotyping the entire haplotype block it sits in.

---

<!-- .slide: style="font-size:0.85em" -->
## LD and Recombination Over Time

Recombination breaks up chromosomes during meiosis — loci further apart recombine more often

<div style="font-family:monospace; font-size:0.85em; text-align:left; padding:0.5em 1em; background:rgba(255,255,255,0.05); border-radius:6px; margin:0.5em 0;">

Haplotype: A — B ——— C (loci in order along chromosome)

Over many generations:
- A and B recombine less often (close together) → stay in LD longer
- B and C recombine more often (farther apart) → reach equilibrium faster

</div>

**A and B retain LD longer than B and C**  
→ more linkage disequilibrium between A and B than between B and C

Note: Recombination interacts with selection, mutation, and genetic drift to determine LD levels. Selection sweeps are a vivid example: when a beneficial mutation rises rapidly in frequency, it drags along the surrounding haplotype before recombination can break it up. The result is an extended region of high LD flanking the selected variant — a "selective sweep" signature. Conversely, regions under balancing selection maintain multiple common haplotypes, which over time accumulate recombination events and show unusually low LD. Most of the genome, though, is selectively neutral, so physical distance is the main predictor of LD decay.

---

<!-- .slide: style="font-size:0.85em" -->
## LD Erodes Over Generations

<img src="images/linkage_ld.svg" class="r-stretch">
<small style="display:block;">DOI: 10.1371/journal.pcbi.1002822</small>

Note: Each generation, recombination breaks haplotypes into shorter segments — LD blocks shrink over time. Older populations (Africans) have shorter blocks; recently founded populations have longer ones. Within a family, linkage occurs when two genetic markers remain linked on a chromosome rather than being broken apart by recombination events during meiosis. In a population, contiguous stretches of founder chromosomes from the initial generation are sequentially reduced in size by recombination events. Over time, a pair of markers in the population move from linkage disequilibrium to linkage equilibrium as recombination events eventually occur between every possible point on the chromosome.

---

<!-- .slide: style="font-size:0.85em" -->
## LD Blocks Enable Tag SNPs

<img src="images/ld_decay.svg" class="r-stretch">
<small style="display:block;">1000 Genomes Project · PMC4750478</small>

Note: LD decays at different rates across populations — faster in African populations (more generations of recombination → shorter blocks) and slower in recently founded non-African populations. But even the fastest-decaying populations retain LD blocks spanning tens of kilobases. This means a small set of carefully chosen "tag SNPs" can capture most common genetic variation through LD. GWAS arrays exploit this: ~500k–1M tag SNPs together tag nearly all common variants without sequencing the whole genome. The tradeoff: shorter LD blocks in African populations require more tag SNPs but give finer localization of causal variants after discovery.

---

<!-- .slide: style="font-size:0.60em" -->
## Dichotomous Traits

<p style="margin:0.2em 0;">For case-control studies, we compare allele frequencies between affected (cases) and unaffected (controls) individuals</p>
<p style="margin:0.2em 0;">Risk allele at 30% in cases vs. 15% in controls → <strong>odds ratio ≈ 2.4</strong> — carriers have ~2.4× higher odds of disease; OR > 1 means the allele is enriched in cases</p>

<img src="images/dichotomous_trait.svg" class="r-stretch">

Note: The odds ratio is the core statistic for case-control association. OR = (cases with allele / cases without) ÷ (controls with allele / controls without). OR of 1 means no association; OR > 1 means risk allele; OR < 1 means protective allele. GWAS applies this exact test to each of hundreds of thousands of SNPs simultaneously, which is why the significance threshold is so stringent — p < 5×10⁻⁸ rather than p < 0.05. For continuous traits like blood pressure or BMI, the equivalent test is linear regression rather than logistic regression, and the effect size is a beta coefficient rather than an odds ratio.

---

<!-- .slide: style="font-size:0.72em" -->
## GWAS: Identifying Genotype–Phenotype Associations

**Design:** genotype 500K–1M SNPs in cases and controls; test each SNP for frequency differences

**Why SNP arrays work:** LD means each typed SNP tags nearby variants — imputation then infers millions of un-typed variants from reference panels (1000G, TOPMed)

<img src="images/manhattan_wiki.png" class="r-stretch">

Note: GWAS identifies associations but does not explain mechanism. The association is with the tagged haplotype, not necessarily the causal variant. Fine-mapping and functional follow-up are needed to identify the causal variant and the gene it acts on. GTEx v8 identifies ~16,000 eGenes across 49 tissues and millions of significant cis-eQTL variant–gene pairs that help interpret non-coding GWAS hits. Threshold: p < 5×10⁻⁸ — Bonferroni correction for ~1 million independent tests. Most hits are non-coding — variants act as eQTLs, altering enhancer activity or TF binding to change nearby gene expression.

---

<!-- .slide: style="font-size:0.65em" -->
## Polygenic Risk Scores: From GWAS Hits to Individual Risk

Most common diseases are driven by **thousands of variants** each with a tiny effect — not just the genome-wide significant peaks

$$\text{PRS} = \sum_{i=1}^{N} \hat{\beta}_i \cdot G_i \qquad G_i \in \{0, 1, 2\}$$

$\hat{\beta}_i$: GWAS effect estimate for SNP $i$ · $G_i$: dosage of risk allele

| Trait | Variants used | Top 10% vs. bottom 10% risk |
|---|---|---|
| Coronary artery disease | ~6 million | 3× higher risk |
| Breast cancer | ~300K | 2× higher risk |
| Type 2 diabetes | ~7 million | 2.5× higher risk |

**Key limitation:** PRS trained on European GWAS cohorts transfers poorly to other ancestries — a major driver of health disparities in genomic medicine

Note: Clinical applications include earlier statin therapy for high-PRS coronary artery disease, earlier breast cancer screening, and earlier lifestyle intervention for type 2 diabetes. PRS uses all variants (not just p < 5×10⁻⁸) because the aggregate of sub-threshold variants explains substantial heritability. Transferability is poor because LD patterns and allele frequencies differ between populations. A SNP that tags a causal variant in Europeans may not tag the same variant in Africans, so a PRS trained in Europeans systematically underestimates risk in African-ancestry individuals.

---

<!-- .slide: style="font-size:0.85em" -->
## Race Is Not a Genetic Variable

The ancestry problem in PRS reflects a deeper issue in clinical medicine: **race** has historically been used as a proxy for genetic background in drug dosing, risk calculators, and treatment guidelines

Race is a social construct — within any racial category, individuals vary enormously in their actual genetic ancestry

**Using race as a genetic proxy can mislead clinical decisions** — as the following example illustrates

Note: Examples of race used as a clinical variable include eGFR equations (race correction for kidney function), spirometry reference ranges, and drug dosing guidelines. The genomic perspective — that race is a poor proxy for the underlying genetic variation that actually matters — has motivated efforts to remove race from clinical algorithms and replace it with measured genetic ancestry where relevant.

---

<!-- .slide: style="font-size:0.85em" -->
## Blood Pressure Response to ACE Inhibitors

<img src="images/ace_inhibitors.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">
<small style="display:block;">PMID: 14757779</small>

Note: Before this 2004 study, clinical guidelines recommended ACE inhibitors less strongly for Black patients, based on observed average differences in drug response by race. The study found that 81% of individuals — across both self-identified racial groups — showed similar drug-associated changes in diastolic blood pressure. The clinical takeaway is not that race is irrelevant to drug response in every patient, but that using race as a categorical predictor assigns the wrong treatment to a large fraction of people. Individual variation within any racial category is enormous. The genomic correction is to measure the actual biological variable — ancestry proportion, pharmacogenomic genotype — rather than using race as a proxy for it.

---

<!-- .slide: style="font-size:0.65em" -->
## Individual Ancestry Is More Relevant

**Individual genetic ancestry** more accurately captures genomic variation relevant to drug response, disease risk, and clinical decision-making than self-identified race

<img src="images/ancestry.png" class="r-stretch" style="background:#fff; padding:4px; border-radius:4px;">

Note: The ACE inhibitor study on the previous slide used self-identified race as a proxy, and found it was an imperfect predictor. The reason is that race is a social category — the genetic variation that actually determines drug response doesn't map cleanly onto racial categories. Within "African American," for example, there is enormous variation in West African versus European ancestry fractions. PRS trained on European GWAS cohorts transfers poorly to African-ancestry individuals for the same reason. The practical implication for clinical genomics: ancestry should be measured genetically, not assumed from appearance or self-report. Continental ancestry proportions from PCA or ADMIXTURE analysis are better predictors than racial categories for pharmacogenomic and disease risk applications.

---

<!-- .slide: style="font-size:0.72em" -->
## Summary

- Variants arise from replication errors, mutagen damage, and de novo mutations — germline variants are heritable, somatic are not
- Sequencing technology determines what we can detect: SNPs are easy, SVs require long reads or multiple signals
- Most human variation (~88%) is **within** populations; humans have lower diversity than great apes due to a small ancestral effective population and out-of-Africa bottlenecks
- All modern genomes carry a **ghost archaic** component (~0.5–1.1%, predating the out-of-Africa split); non-Africans additionally carry **1–4% Neanderthal** (Melanesians also ~3–5% Denisovan)
- Variant–disease associations span a spectrum: rare high-effect Mendelian variants to common small-effect GWAS hits aggregated into **polygenic risk scores**
- **Linkage disequilibrium** enables GWAS by tagging haplotype blocks; most hits are non-coding and act through gene regulation
- Race is a social construct — **individual genetic ancestry** is the relevant variable for genomic medicine

Note: Close the loop back to the four learning objectives. First: variants arise from replication errors, mutagen damage, and de novo mutations — the paternal age effect means the father's age at conception directly predicts the number of new mutations a child is born with. Second: we detect these variants by shotgun sequencing — aligning short reads back to a reference — and each technology has blind spots, particularly for structural variants in repetitive regions. Third: most human genetic variation is shared within populations, not between them; African populations retain the most diversity; all modern genomes carry a ghost archaic component (~0.5–1.1%) predating the out-of-Africa split, while non-Africans additionally carry 1–4% Neanderthal and Melanesians ~3–5% Denisovan. Fourth: the genetic architecture of a disease determines how it is discovered — rare high-penetrance variants through family-based sequencing, common low-effect variants through GWAS in large population cohorts, with LD as the bridge that makes GWAS possible. The clinical translation — PRS, ancestry-based medicine — is still maturing, but the genomic principles this lecture covered are the foundation.
